
import Groq from "groq-sdk";

const getGroq = () => {
    if (!process.env.GROQ_API_KEY) {
        throw new Error("GROQ_API_KEY is missing in .env");
    }

    return new Groq({
        apiKey: process.env.GROQ_API_KEY
    });
};

export const generateInterviewQuestions = async (req, res) => {
    try {
        const { role, difficulty } = req.body;

        if (!role || typeof role !== "string" || !role.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a job role."
            });
        }

        const allowedDifficulties = [
            "Beginner",
            "Intermediate",
            "Advanced"
        ];

        const selectedDifficulty = allowedDifficulties.includes(difficulty)
            ? difficulty
            : "Intermediate";

        const groq = getGroq();

        const response = await groq.chat.completions.create({
            model: "openai/gpt-oss-120b",
            messages: [
                {
                    role: "system",
                    content: `You are an experienced technical interviewer.
                    Generate exactly 8 relevant interview questions.
                    Return valid JSON in this structure:
                    {
                        "questions": [
                            {
                                "question": "Question text",
                                "answer": "Clear sample answer"
                            }
                        ]
                    }
                    Include technical and practical questions.
                    Keep answers concise but informative.`
                },
                {
                    role: "user",
                    content: `Job role: ${role.trim()}
                    Difficulty: ${selectedDifficulty}`
                }
            ],
            response_format: {
                type: "json_object"
            },
            temperature: 0.4
        });

        const result = JSON.parse(
            response.choices[0].message.content
        );

        if (!Array.isArray(result.questions)) {
            throw new Error("Invalid AI response format");
        }

        return res.status(200).json({
            success: true,
            message: "Interview questions generated successfully",
            questions: result.questions
        });

    } catch (error) {
        console.error("Interview generation error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to generate interview questions. Please try again."
        });
    }
};
