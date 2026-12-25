import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./connect_db/db.js";
import authRoutes from "./routing/authRoutes.js";
import formRoutes from "./routing/formRoutes.js";
import userRoutes from "./routing/userRoutes.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

const allowedOrigins = (
  process.env.CORS_ORIGIN || "http://localhost:3000,http://localhost:5173,https://fpsolanki.vercel.app"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use((req, res, next) => {
  if (req.headers["access-control-request-private-network"]) {
    res.setHeader("Access-Control-Allow-Private-Network", "true");
  }
  next();
});

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes("*") || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "x-user-email",
      "x-user-password",
    ],
  })
);
app.use(express.json());

// Basic health check
app.get("/", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (err) {
    res.status(500).json({ status: "error", database: err.message });
  }
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/form", formRoutes);
app.use("/api/users", userRoutes);

// Only start listener locally (Vercel handles serverless invocation)
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

export default app;
