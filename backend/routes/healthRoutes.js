
import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "AI Career Copilot API is running!"
    });
});

export default router;
