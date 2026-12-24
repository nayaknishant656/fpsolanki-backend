import { User } from "../models/User.js";

export async function authMiddleware(req, res, next) {
  const email = req.body?.email || req.headers["x-user-email"];
  const password = req.body?.password || req.headers["x-user-password"];

  if (!email || !password) {
    return res.status(401).json({ error: "Email and password are required" });
  }

  try {
    const user = await User.findByEmail(email);

    // Note: hash passwords (e.g. bcrypt/scrypt) before using in production
    if (!user || user.password !== password) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    req.user = { id: user.id, email: user.email };
    next();
  } catch (err) {
    console.error("Auth error:", err.message);
    return res.status(500).json({ error: "Authentication check failed" });
  }
}
