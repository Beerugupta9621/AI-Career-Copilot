
import Groq from "groq-sdk";
import Resume from "../models/Resume.js";

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

// AI Resume Analyzer
export const analyzeResume = async (req, res) => {
    try {
        const resume = await Resume.findOne({
            user: req.user.id
        }).sort({ createdAt: -1 });

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Please upload your resume first"
            });
        }

        const response = await groq.chat.completions.create({
            model: "openai/gpt-oss-120b",
            messages: [
                {
                    role: "system",
                    content: `Analyze the resume and return JSON containing:
                    score (0-100), strengths (array), weaknesses (array),
                    missingSkills (array), and suggestions (array).`
                },
                {
                    role: "user",
                    content: resume.extractedText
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


// AI Job Description Matching
export const matchJobDescription = async (req, res) => {
    try {
        const { jobDescription } = req.body;

        if (!jobDescription || !jobDescription.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a job description"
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

        const response = await groq.chat.completions.create({
            model: "openai/gpt-oss-120b",
            messages: [
                {
                    role: "system",
                    content: `You are an expert technical recruiter.
                    Compare the resume with the job description.
                    Return JSON containing:
                    matchScore (0-100),
                    matchingSkills (array),
                    missingSkills (array),
                    strengths (array),
                    weaknesses (array),
                    recommendations (array).
                    Be honest and use only the provided information.`
                },
                {
                    role: "user",
                    content: `
                    RESUME:
                    ${resume.extractedText}

                    JOB DESCRIPTION:
                    ${jobDescription}
                    `
                }
            ],
            response_format: {
                type: "json_object"
            },
            temperature: 0.2
        });

        const result = JSON.parse(
            response.choices[0].message.content
        );

        return res.status(200).json({
            success: true,
            message: "Job description matched successfully",
            result
        });

    } catch (error) {
        console.error("Job matching error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Job matching failed"
        });
    }
};
