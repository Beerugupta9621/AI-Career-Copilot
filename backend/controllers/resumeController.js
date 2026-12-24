import fs from "fs";
import { PDFParse } from "pdf-parse";
import Resume from "../models/Resume.js";

export const uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a PDF resume"
            });
        }

        const fileBuffer = fs.readFileSync(req.file.path);

        const parser = new PDFParse({
            data: fileBuffer
        });

        let pdfData;

        try {
            pdfData = await parser.getText();
        } finally {
            await parser.destroy();
        }

        const extractedText = pdfData.text.trim();

        if (!extractedText) {
            fs.unlinkSync(req.file.path);

            return res.status(400).json({
                success: false,
                message: "No readable text found in this PDF"
            });
        }

        const resume = await Resume.create({
            user: req.user.id,
            fileName: req.file.originalname,
            extractedText
        });

        // Delete the uploaded PDF after saving its text
        if (fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }

        return res.status(201).json({
            success: true,
            message: "Resume uploaded successfully",
            resume: {
                id: resume._id,
                fileName: resume.fileName,
                extractedText: resume.extractedText
            }
        });

    } catch (error) {
        console.error("Resume upload error:", error.message);

        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }

        return res.status(500).json({
            success: false,
            message: "Resume processing failed"
        });
    }
};