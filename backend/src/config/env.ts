import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),

  PORT: z.coerce.number().int().positive().default(5000),

  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),

  JWT_SECRET: z.string().min(1, "JWT_SECRET is required"),

  JWT_ISSUER: z.string().min(1).default("seatflow-api"),

  JWT_AUDIENCE: z.string().min(1).default("seatflow-client"),
});

export const env = envSchema.parse(process.env);
