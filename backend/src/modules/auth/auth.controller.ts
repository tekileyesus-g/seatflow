import type { Request, Response, NextFunction } from "express";
import { loginSchema, registerSchema } from "./auth.validation.js";
import { loginUser, registerUser } from "./auth.service.js";

export async function registerController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = registerSchema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        message: "Validation failed",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });

      return;
    }

    const user = await registerUser(result.data);
    res.status(201).json({
      message: "Successfully registered",
      data: { user },
    });
  } catch (error) {
    next(error);
  }
}

export async function loginController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = await loginSchema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        message: "Validation failed",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });

      return;
    }

    const user = await loginUser(result.data);

    res.status(200).json({
      message: "Crediantial verified successfully",
      data: { user },
    });
  } catch (error) {
    next(error);
  }
}
