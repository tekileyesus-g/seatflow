import { db, pool } from "../database/client.js";
import { businesses } from "../database/schema/businesses.js";
import { memberships } from "../database/schema/memberships.js";

async function createBusinessWithOwner() {
  try {
    const result = await db.transaction(async (tx) => {
      const [business] = await tx
        .insert(businesses)
        .values({
          ownerId: "YOUR_EXISTING_USER_UUID",
          name: "SeatFlow Hotel",
          slug: "seatflow-hotel",
          timezone: "Africa/Addis_Ababa",
        })
        .returning();

      if (!business) {
        throw new Error("Business creation failed");
      }

      const [membership] = await tx
        .insert(memberships)
        .values({
          userId: business.ownerId,
          businessId: business.id,
          role: "owner",
        })
        .returning();

      return { business, membership };
    });

    console.log("Business and owner membership created:", result);
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error(error.message);
    }

    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

createBusinessWithOwner();

