
import {
  pgTable,
  uuid,
  varchar,
  text,
  integer,
  numeric,
  boolean,
  timestamp,
  index,
  check,
} from "drizzle-orm/pg-core";

import { sql } from "drizzle-orm";
import { businesses } from "./businesses.js";
import { resourceTypeEnum } from "./enums.js";

export const resources = pgTable(
  "resources",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),

    name: varchar("name", { length: 150 }).notNull(),

    description: text("description"),

    type: resourceTypeEnum("type").notNull(),

    capacity: integer("capacity").notNull().default(1),

    pricePerHour: numeric("price_per_hour", {
      precision: 12,
      scale: 2,
    }).notNull().default("0"),

    currency: varchar("currency", { length: 3 })
      .notNull()
      .default("ETB"),

    isActive: boolean("is_active").notNull().default(true),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    }).notNull().defaultNow(),

    updatedAt: timestamp("updated_at", {
      withTimezone: true,
    }).notNull().defaultNow(),
  },
  (table) => [
    check(
      "resources_capacity_positive",
      sql`${table.capacity} > 0`
    ),

    check(
      "resources_price_nonnegative",
      sql`${table.pricePerHour} >= 0`
    ),

    index("resources_business_id_idx")
      .on(table.businessId),

    index("resources_business_active_idx")
      .on(table.businessId, table.isActive),
  ]
);
