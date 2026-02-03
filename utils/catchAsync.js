/**
 * catchAsync - A wrapper for asynchronous Express route handlers.
 */
export const catchAsync = (fn) => {
  return (req, res, next) => {
    // We execute the function and catch any errors, 
    // passing them directly to the global error handler via next(err)
    fn(req, res, next).catch(next);
  };
};