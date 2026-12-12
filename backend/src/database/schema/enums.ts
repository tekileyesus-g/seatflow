import { pgEnum } from "drizzle-orm/pg-core";

export const businessRoleEnum = pgEnum("business_role", [
  "owner",
  "admin",
  "staff",
]);

export const resourceTypeEnum = pgEnum("resource_type", [
  "room",
  "meeting_space",
  "equipment",
  "service",
]);

export const reservationStatusEnum = pgEnum("reservation_status", [
  "pending",
  "confirmed",
  "rejected",
  "cancelled",
  "completed",
]);
