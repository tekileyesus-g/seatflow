import { eq } from "drizzle-orm";

import { db } from "../../database/client.js";
import { businesses } from "../../database/schema/businesses.js";

export async function findBusinessById(id: string) {
  const [business] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.id, id))
    .limit(1);

  return business ?? null;
}

export async function findBusinessesByOwner(ownerId: string) {
  return db.select().from(businesses).where(eq(businesses.ownerId, ownerId));
}

export async function createBusiness(data: typeof businesses.$inferInsert) {
  const [business] = await db.insert(businesses).values(data).returning();

  return business;
}
