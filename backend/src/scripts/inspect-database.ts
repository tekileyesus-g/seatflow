import { db, pool } from "../database/client.js";
import { users } from "../database/schema/users.js";
import { businesses } from "../database/schema/businesses.js";
import { resources } from "../database/schema/resources.js";

async function inspectDatabase() {
  try {
    const allUsers = await db.select().from(users);

    const allBusinesses = await db
      .select()
      .from(businesses);

    const allResources = await db
      .select()
      .from(resources);

    console.log("Users:", allUsers);
    console.log("Businesses:", allBusinesses);
    console.log("Resources:", allResources);
  } catch (error: unknown) {
    console.error("Database inspection failed:", error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

inspectDatabase();
