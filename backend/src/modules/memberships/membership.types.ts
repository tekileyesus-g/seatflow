
export const BUSINESS_ROLES = [
  "owner",
  "admin",
  "manager",
  "staff",
] as const;

export type BusinessRole =
  (typeof BUSINESS_ROLES)[number];

export interface AuthenticatedMembership {
  membershipId: string;
  userId: string;
  businessId: string;
  role: BusinessRole;
}
