
import Groq from "groq-sdk";
import Resume from "../models/Resume.js";

export const analyzeResume = async (req, res) => {
    try {
        if (!process.env.GROQ_API_KEY) {
            return res.status(500).json({
                success: false,
                message: "Groq API key is missing"
            });
        }

        const resume = await Resume.findOne({
            user: req.user.id
        }).sort({ createdAt: -1 });

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Please upload your resume first"
            });
        }

        const groq = new Groq({
            apiKey: process.env.GROQ_API_KEY
        });

        const response = await groq.chat.completions.create({
            model: "openai/gpt-oss-120b",
            messages: [
                {
                    role: "system",
                    content: `You are an expert resume analyzer and career advisor.
                    Analyze the resume and return a JSON object with:
                    score (0-100), strengths (array), weaknesses (array),
                    missingSkills (array), and suggestions (array).
                    Give practical and honest feedback.`
                },
                {
                    role: "user",
                    content: `Analyze this resume:\n\n${resume.extractedText}`
                }
            ],
            response_format: {
                type: "json_object"
            },
            temperature: 0.2
        });

        const analysis = JSON.parse(
            response.choices[0].message.content
        );

        return res.status(200).json({
            success: true,
            message: "Resume analyzed successfully",
            analysis
        });

    } catch (error) {
        console.error("Resume analysis error:", error.message);

        return res.status(500).json({
            success: false,
            message: "AI resume analysis failed"
        });
    }
};
