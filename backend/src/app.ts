import express from "express";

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

export default app;
