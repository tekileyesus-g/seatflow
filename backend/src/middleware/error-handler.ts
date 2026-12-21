
import type {
  Request,
  Response,
  NextFunction,
} from "express";

import { AuthError } from "../modules/auth/auth.service.js";

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (error instanceof AuthError) {
    res.status(error.statusCode).json({
      message: error.message,
    });
    return;
  }

  console.error("Unhandled application error:", error);

  res.status(500).json({
    message: "Internal server error",
  });
}
