import express from "express";
import { createForm } from "../controllers/form.controller.js";

const router = express.Router();

router.post("/create", createForm);


export default router;