import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./connect_db/db.js";
import authRoutes from "./routing/authRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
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

// Only start listener locally (Vercel handles serverless invocation)
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

export default app;
