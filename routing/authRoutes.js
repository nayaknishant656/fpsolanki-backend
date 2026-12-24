import { Router } from "express";
import { authMiddleware } from "../auth/authMiddleware.js";

const router = Router();

router.post("/check", authMiddleware);

export default router;
