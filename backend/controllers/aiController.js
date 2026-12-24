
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

        const groq = new Groq({
            apiKey: process.env.GROQ_API_KEY
        });

        const response = await groq.chat.completions.create({
            model: "openai/gpt-oss-120b",
            messages: [
                {
                    role: "system",
                    content: `You are an expert technical recruiter.
                    Compare the candidate's resume with the job description.
                    Return a JSON object containing:
                    matchScore (0-100),
                    matchingSkills (array),
                    missingSkills (array),
                    strengths (array),
                    weaknesses (array),
                    recommendations (array).
                    Be honest and base your analysis only on the provided information.
                    Do not assume the candidate has skills that are not mentioned.`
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
