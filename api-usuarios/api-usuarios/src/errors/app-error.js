class AppError extends Error {
  constructor(status, error, message, details = []) {
    super(message);
    this.name = "AppError";
    this.status = status;
    this.error = error;
    this.details = details;
    Error.captureStackTrace?.(this, this.constructor);
  }
}

module.exports = { AppError };