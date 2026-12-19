import {
  pgTable,
  uuid,
  varchar,
  text,
  index,
  timestamp,
} from "drizzle-orm/pg-core";

import { users } from "./users.js";

export const businesses = pgTable(
  "businesses",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    ownerId: uuid("owner_id")
      .notNull()
      .references(() => users.id, { onDelete: "restrict" }),

    name: varchar("name", { length: 150 }).notNull(),

    slug: varchar("slug", { length: 180 }).notNull().unique(),

    description: text("description"),

    timezone: varchar("timezone", { length: 100 })
      .notNull()
      .default("Africa/Addis_Ababa"),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .notNull()
      .defaultNow(),

    updatedAt: timestamp("updated_at", {
      withTimezone: true,
    })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("businesses_owner_id_idx").on(table.ownerId)],
);
