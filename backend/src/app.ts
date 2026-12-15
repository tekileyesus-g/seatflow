import express from "express";
import { registerSchema } from "./modules/auth/auth.schema.js";
import { validateBody } from "./middleware/validate.js";

const app = express();

// Parse incoming JSON request bodies.
app.use(express.json());

// Health-check endpoint.
app.get("/api/v1/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "seatflow-api",
    timestamp: new Date().toISOString(),
  });
});

app.post(
  "/api/v1/practice/register",
  validateBody(registerSchema),
  (req, res) => {
    res.status(201).json({
      success: true,
      message: "Registration data validated",
      data: req.body,
    });
  },
);

export default app;
