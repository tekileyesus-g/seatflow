
import {
  pgTable,
  uuid,
  integer,
  time,
  timestamp,
  boolean,
  text,
  index,
  check,
} from "drizzle-orm/pg-core";

import { sql } from "drizzle-orm";
import { resources } from "./resources.js";

export const availabilityRules = pgTable(
  "availability_rules",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    resourceId: uuid("resource_id")
      .notNull()
      .references(() => resources.id, { onDelete: "cascade" }),

    dayOfWeek: integer("day_of_week").notNull(),

    startTime: time("start_time").notNull(),

    endTime: time("end_time").notNull(),

    effectiveFrom: timestamp("effective_from", {
      withTimezone: true,
    }),

    effectiveUntil: timestamp("effective_until", {
      withTimezone: true,
    }),

    isActive: boolean("is_active").notNull().default(true),
  },
  (table) => [
    check(
      "availability_day_valid",
      sql`${table.dayOfWeek} BETWEEN 0 AND 6`
    ),

    check(
      "availability_time_valid",
      sql`${table.endTime} > ${table.startTime}`
    ),

    check(
      "availability_date_range_valid",
      sql`${table.effectiveUntil} IS NULL OR ${table.effectiveFrom} IS NULL OR ${table.effectiveUntil} > ${table.effectiveFrom}`
    ),

    index("availability_rules_resource_idx")
      .on(table.resourceId),
  ]
);

export const availabilityExceptions = pgTable(
  "availability_exceptions",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    resourceId: uuid("resource_id")
      .notNull()
      .references(() => resources.id, { onDelete: "cascade" }),

    startsAt: timestamp("starts_at", {
      withTimezone: true,
    }).notNull(),

    endsAt: timestamp("ends_at", {
      withTimezone: true,
    }).notNull(),

    isAvailable: boolean("is_available")
      .notNull()
      .default(false),

    reason: text("reason"),
  },
  (table) => [
    check(
      "availability_exception_range_valid",
      sql`${table.endsAt} > ${table.startsAt}`
    ),

    index("availability_exceptions_resource_idx")
      .on(table.resourceId),
  ]
);
