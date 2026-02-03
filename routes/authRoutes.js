import express from 'express';
import passport from 'passport';
import jwt from 'jsonwebtoken';
import { catchAsync } from '../utils/catchAsync.js';
import { AppError } from '../utils/AppError.js';

const router = express.Router();

// --- HELPERS ---

/**
 * Generates a JWT for a given user ID
 */
const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

/**
 * Sends the JWT via a secure HTTP-Only cookie
 */
const sendCookie = (res, token) => {
  const cookieOptions = {
    expires: new Date(
      Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000
    ),
    httpOnly: true,
    // Set secure to true only in production (requires HTTPS)
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'Lax',
  };

  res.cookie('jwt', token, cookieOptions);
};

// --- ROUTES ---

/**
 * @route   POST /api/auth/login
 * @desc    Manual login using .env credentials
 */
router.post('/login', catchAsync(async (req, res, next) => {
  const { username, password } = req.body;

  // Check if username and password exist
  if (!username || !password) {
    return next(new AppError('Please provide username and password!', 400));
  }

  // Check if credentials match .env variables
  if (username === process.env.JWT_USERNAME && password === process.env.JWT_PASSWORD) {
    // We log in as 'user123' (the owner of the mock tasks)
    const token = signToken('user123');
    sendCookie(res, token);

    return res.status(200).json({
      status: 'success',
      message: 'Logged in successfully as user123',
      token
    });
  }

  // If credentials fail
  return next(new AppError('Incorrect username or password', 401));
}));

/**
 * @route   GET /api/auth/google
 * @desc    Redirect to Google Consent Screen
 */
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

/**
 * @route   GET /api/auth/google/callback
 * @desc    Google callback handler
 */
router.get(
  '/google/callback',
  passport.authenticate('google', { failureRedirect: '/login', session: false }),
  (req, res) => {
    // Generate token for the user returned by Passport
    const token = signToken(req.user.id);
    sendCookie(res, token);

    // Redirect to the tasks page upon success
    res.redirect('/api/tasks');
  }
);

/**
 * @route   GET /api/auth/logout
 * @desc    Clears the JWT cookie
 */
router.get('/logout', (req, res) => {
  res.cookie('jwt', 'loggedout', {
    expires: new Date(Date.now() + 10 * 1000), // Expires in 10 seconds
    httpOnly: true,
  });
  
  res.status(200).json({ 
    status: 'success', 
    message: 'You have been logged out.' 
  });
});

export default router;