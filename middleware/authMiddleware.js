import jwt from 'jsonwebtoken';
import { AppError } from '../utils/AppError.js';
import { catchAsync } from '../utils/catchAsync.js';

/**
 * protect Middleware
 * Checks if the user is logged in before allowing access to a route.
 */
export const protect = catchAsync(async (req, res, next) => {
  let token;

  // Get token from cookies
if (req.cookies.jwt) {
    token = req.cookies.jwt;
  }

  // Check if token exists
  if (!token || token === 'loggedout') {
    return next(
      new AppError('You are not logged in! Please log in to get access.', 401)
    );
  }


  // Verify the token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Grant access to the protected route
    req.user = { id: decoded.id };
    next();
  } catch (error) {
    return next(new AppError('Invalid token. Please log in again!', 401));
  }
});