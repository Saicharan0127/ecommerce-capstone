/**
 * 404 Not Found handler for unmatched API routes.
 */
export function notFoundHandler(req, res, next) {
  res.status(404).json({
    success: false,
    message: `API route not found: ${req.method} ${req.originalUrl}`,
  });
}

/**
 * Centralized Express error-handling middleware.
 */
export function errorHandler(err, req, res, next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  if (err.name === "ValidationError") {
    statusCode = 400;
    const messages = Object.values(err.errors).map((val) => val.message);
    message = messages.join(" ");
  } else if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource identifier.";
  }

  if (process.env.NODE_ENV !== "test") {
    console.error(`[Error ${statusCode}]`, err.message);
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
}
