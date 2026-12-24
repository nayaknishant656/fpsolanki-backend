import { Router } from "express";
import { authMiddleware } from "../auth/authMiddleware.js";
import { checkAuth } from "../controllers/authController.js";

const router = Router();

router.post("/check", authMiddleware, checkAuth);

export default router;
