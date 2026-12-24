
import type {
  Request,
  Response,
  NextFunction,
} from "express";

import {
  findActiveMembership,
} from "../modules/memberships/membership.repository.js";

export async function requireBusinessMembership(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.user) {
      res.status(401).json({
        message: "Authentication required",
      });
      return;
    }

    const businessId = req.params.businessId;

    if (typeof businessId !== "string" || businessId.length === 0) {
      res.status(400).json({
        message: "Business ID is required",
      });
      return;
    }

    const membership = await findActiveMembership(
      req.user.userId,
      businessId,
    );

    if (!membership) {
      res.status(403).json({
        message: "Active business membership required",
      });
      return;
    }

    req.membership = {
      membershipId: membership.membershipId,
      userId: membership.userId,
      businessId: membership.businessId,
      role: membership.role,
    };

    next();
  } catch (error) {
    next(error);
  }
}
