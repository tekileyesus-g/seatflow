import { sql } from "drizzle-orm";
import { db, pool } from "../database/client.js";

async function checkDatabase() {
  try {
    const result = await db.execute(
      sql`SELECT NOW() AS current_time`
    );

    console.log("Database connected successfully!");
    console.log(result.rows[0]);
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

checkDatabase();
