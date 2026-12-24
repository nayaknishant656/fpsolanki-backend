import { User } from "../models/User.js";

const gmailRegex = /^[a-zA-Z0-9]+(?:\.[a-zA-Z0-9]+)*@gmail\.com$/i;
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,}$/;

export async function authMiddleware(req, res) {
  const rawEmail =
    req.body?.gmail ?? req.body?.email ?? req.headers["x-user-email"];
  const rawPassword = req.body?.password ?? req.headers["x-user-password"];

  if (typeof rawEmail !== "string" || !rawEmail.trim()) {
    return res.status(400).json({
      success: false,
      message: "Gmail address is required.",
    });
  }

  const normalizedEmail = rawEmail.trim().toLowerCase();
  if (!gmailRegex.test(normalizedEmail)) {
    return res.status(400).json({
      success: false,
      message: "Enter a valid Gmail address.",
    });
  }

  if (typeof rawPassword !== "string" || !rawPassword) {
    return res.status(400).json({
      success: false,
      message: "Password is required.",
    });
  }

  if (!passwordRegex.test(rawPassword)) {
    return res.status(400).json({
      success: false,
      message:
        "Password must contain at least 8 characters, uppercase, lowercase, number and special character, with no spaces.",
    });
  }

  try {
    const user = await User.findByEmail(normalizedEmail);

    // Note: hash passwords (e.g. bcrypt/scrypt) before using in production
    if (!user || user.password !== rawPassword) {
      return res.status(401).json({
        success: false,
        message: "Invalid Gmail or password.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Authenticated",
      user: {
        user_id: user.user_id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("Auth error:", err.message);
    return res.status(500).json({
      success: false,
      message: "Authentication check failed.",
    });
  }
}
