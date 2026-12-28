import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./connect_db/db.js";
import authRoutes from "./routing/authRoutes.js";
import formRoutes from "./routing/formRoutes.js";
import userRoutes from "./routing/userRoutes.js";
import logRoutes from "./routing/logRoutes.js";
import rbacRoutes from "./routing/rbac.route.js";
import docsRoutes from "./routing/docsRoutes.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

const allowedOrigins = (
  process.env.CORS_ORIGIN || "http://localhost:3000,http://localhost:5173,https://fpsolanki.vercel.app,http://localhost:5001"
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
  cors((req, callback) => {
    const origin = req.header("Origin");
    const proto = req.header("x-forwarded-proto") || req.protocol;
    const host = req.get("host");
    const sameOrigin = host ? `${proto}://${host}` : null;

    const isAllowed =
      !origin ||
      allowedOrigins.includes("*") ||
      allowedOrigins.includes(origin) ||
      (sameOrigin && origin === sameOrigin);

    if (isAllowed) {
      return callback(null, {
        origin: true,
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: [
          "Content-Type",
          "Authorization",
          "x-user-email",
          "x-user-password",
        ],
      });
    }

    return callback(new Error(`Origin ${origin} not allowed by CORS`));
  })
);
app.use(express.json());

// Silence Chrome DevTools workspace probe 404 CSP warning
app.get("/.well-known/appspecific/com.chrome.devtools.json", (_req, res) => {
  res.status(204).end();
});

app.get("/", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (err) {
    res.status(500).json({ status: "error", database: err.message });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/form", formRoutes);
app.use("/api/users", userRoutes);
app.use("/api/logs", logRoutes);
app.use("/api/rbac", rbacRoutes);
app.use("/docs", docsRoutes);

// Only start listener locally (Vercel handles serverless invocation)
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

export default app;
