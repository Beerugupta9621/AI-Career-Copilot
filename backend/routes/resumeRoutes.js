
import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import protect from "../middleware/authMiddleware.js";
import {
    uploadResume
} from "../controllers/resumeController.js";
import {
    analyzeResume,
    matchJobDescription
} from "../controllers/aiController.js";

const router = express.Router();

router.post("/", protect, upload.single("resume"), uploadResume);

router.post("/analyze", protect, analyzeResume);

router.post("/match", protect, matchJobDescription);

export default router;
