
import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import protect from "../middleware/authMiddleware.js";
import { uploadResume } from "../controllers/resumeController.js";
import { analyzeResume } from "../controllers/aiController.js";

const router = express.Router();

router.post("/", protect, upload.single("resume"), uploadResume);

router.post("/analyze", protect, analyzeResume);

export default router;
