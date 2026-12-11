import { env } from "./config/env.js";
import { pool } from "./database/client.js";
import app from "./app.js";

const server = app.listen(env.PORT, () => {
  console.log(`SeatFlow API running on port ${env.PORT}`);
  console.log(`Environment: ${env.NODE_ENV}`);
});

async function shutdown(signal: string) {
  console.log(`${signal} received. Shutting down...`);

  server.close(async () => {
    await pool.end();
    console.log("Server and database connections closed.");
    process.exit(0);
  });
}

process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));
