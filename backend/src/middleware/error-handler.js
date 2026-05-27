import { env } from "../config/env.js";

export function errorHandler(error, req, res, next) {
  console.error(error);

  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    message: statusCode === 500 ? "Internal server error" : error.message,
    error: env.nodeEnv === "development" ? error.message : undefined,
  });
}
