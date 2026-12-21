import express from "express";

import authRouter from "./modules/auth/auth.routes.js";
import { errorHandler } from "./middleware/error-handler.js";

const app = express();

app.use(express.json({ limit: "16kb" }));

app.use("/api/v1/auth", authRouter);

// Error handler must come after routes.
app.use(errorHandler);

export default app;
