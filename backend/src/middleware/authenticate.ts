import type { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../modules/auth/token.service.js";

export async function authenticate(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      res.status(401).json({
        message: "Missing or invalid Authorization header",
      });
      return;
    }

    const token = authorization.slice("Bearer ".length);

    if (!token) {
      res.status(401).json({
        message: "Authenticatioin required",
      });
      return;
    }

    const payload = await verifyAccessToken(token);

    req.user = {
      userId: payload.userId,
    };
    next();
  } catch {
    res.status(401).json({
      message: "Invalid or expired access token",
    });
  }
}
