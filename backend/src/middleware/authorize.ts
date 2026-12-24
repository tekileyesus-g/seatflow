import type {
  Request,
  Response,
  NextFunction,
} from "express";

import type { BusinessRole } from "../modules/memberships/membership.types.js";

export function authorize(...allowedRoles: BusinessRole[]) {
  return (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    const membership = req.membership;

    if (!membership) {
      res.status(403).json({
        message: "Business membership required",
      });
      return;
    }

    if (!allowedRoles.includes(membership.role)) {
      res.status(403).json({
        message: "Insufficient permissions",
      });
      return;
    }

    next();
  };
}
