import express from 'express';
import helmet from 'helmet';
import xss from 'xss-clean';
import mongoSanitize from 'express-mongo-sanitize';
import rateLimit from 'express-rate-limit';
import cookieParser from 'cookie-parser';
import passport from 'passport';

// Internal Imports
import authRouter from './routes/authRoutes.js';
import taskRouter from './routes/taskRoutes.js';
import { AppError } from './utils/AppError.js';

const app = express();

// --- GLOBAL MIDDLEWARE ---

// Set security HTTP headers
app.use(helmet());

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests from this IP, please try again in 15 minutes'
});
app.use('/api', limiter);

// Body parser, reading data from body into req.body
app.use(express.json({ limit: '10kb' }));

// Parse cookies for JWT
app.use(cookieParser());

// Data sanitization against NoSQL query injection
app.use(mongoSanitize());

// Data sanitization against XSS
app.use(xss());

// --- INITIALIZATION ---
app.use(passport.initialize());

// --- ROUTES ---
// On Express 4, we can use simple strings again
app.use('/api/auth', authRouter);
app.use('/api/tasks', taskRouter);

// --- ERROR HANDLING ---

// Catch-all for undefined routes
app.all('*', (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// Global Error Handler
// Centralized Global Error Handling Middleware
app.use((err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  // Check if we are in development mode
  if (process.env.NODE_ENV === 'development') {
    // Detailed error for the developer
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
      stack: err.stack, // Include stack only here
      error: err
    });
  } else {
    // Clean, "Friendly" error for the user in Production
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message
    });
  }
});

export default app;