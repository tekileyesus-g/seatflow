
import {
  pgTable,
  uuid,
  timestamp,
  text,
  numeric,
  varchar,
  check,
  index,
} from "drizzle-orm/pg-core";

import { sql } from "drizzle-orm";

import { users } from "./users.js";
import { resources } from "./resources.js";
import { reservationStatusEnum } from "./enums.js";

export const reservations = pgTable(
  "reservations",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    customerId: uuid("customer_id")
      .notNull()
      .references(() => users.id, { onDelete: "restrict" }),

    resourceId: uuid("resource_id")
      .notNull()
      .references(() => resources.id, { onDelete: "restrict" }),

    startsAt: timestamp("starts_at", {
      withTimezone: true,
    }).notNull(),

    endsAt: timestamp("ends_at", {
      withTimezone: true,
    }).notNull(),

    status: reservationStatusEnum("status")
      .notNull()
      .default("pending"),

    totalPrice: numeric("total_price", {
      precision: 12,
      scale: 2,
    }).notNull(),

    currency: varchar("currency", { length: 3 })
      .notNull()
      .default("ETB"),

    notes: text("notes"),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    }).notNull().defaultNow(),

    updatedAt: timestamp("updated_at", {
      withTimezone: true,
    }).notNull().defaultNow(),
  },
  (table) => [
    check(
      "reservations_time_range_valid",
      sql`${table.endsAt} > ${table.startsAt}`
    ),

    check(
      "reservations_price_nonnegative",
      sql`${table.totalPrice} >= 0`
    ),

    index("reservations_customer_id_idx")
      .on(table.customerId),

    index("reservations_resource_time_idx")
      .on(table.resourceId, table.startsAt, table.endsAt),

    index("reservations_status_idx")
      .on(table.status),
  ]
);
