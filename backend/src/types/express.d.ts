
import type {
  AuthenticatedMembership,
} from "../modules/memberships/membership.types.js";

declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
      };

      membership?: AuthenticatedMembership;
    }
  }
}

export {};
