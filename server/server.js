import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { fileURLToPath } from "node:url";

import connectDB from "./src/config/db.js";
import userRoutes from "./src/routes/userRoutes.js";
import bookingRoutes from "./src/routes/bookingRoutes.js";
import enquiryRoutes from "./src/routes/enquiryRoutes.js";
import hotelRoutes from "./src/routes/hotelRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const parseAllowedOrigins = () => {
  const defaults = ["http://localhost:5173", "http://localhost:4173"];
  const envOrigins = [
    process.env.CLIENT_URL,
    ...(process.env.CORS_ORIGINS ? process.env.CORS_ORIGINS.split(",") : []),
  ]
    .map((origin) => origin?.trim().replace(/\/$/, ""))
    .filter(Boolean);

  return new Set([...defaults, ...envOrigins]);
};

const allowedOrigins = parseAllowedOrigins();

app.use(express.json());
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const normalized = origin.replace(/\/$/, "");
      if (
        allowedOrigins.has(normalized) ||
        (process.env.ALLOW_VERCEL_PREVIEWS === "true" &&
          normalized.endsWith(".vercel.app"))
      ) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);

app.get("/", (_req, res) => {
  res.json({
    service: "YatraNext API",
    status: "running",
    database:
      mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

app.get("/api/health", (_req, res) => {
  res.json({
    status: "OK",
    message: "YatraNext API server is healthy",
    database:
      mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

app.use("/api/auth", userRoutes);
app.use("/api", userRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/hotels", hotelRoutes);

app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
});

app.use((err, _req, res, _next) => {
  console.error("Unhandled server error:", err.message);
  const status = err.message?.startsWith("CORS blocked") ? 403 : 500;
  res.status(status).json({ message: err.message || "Internal server error" });
});

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`YatraNext server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
};

const isDirectExecution =
  process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];

if (isDirectExecution) {
  startServer();
}

export default app;
