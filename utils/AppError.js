/**
 * AppError Class
 * Used to create operational errors that we can predict 
 */
export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);

    this.statusCode = statusCode;
    // Status is 'fail' for 4xx errors and 'error' for 5xx errors
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    
    this.isOperational = true;

    // Prevents this constructor call from appearing in the stack trace
    Error.captureStackTrace(this, this.constructor);
  }
}