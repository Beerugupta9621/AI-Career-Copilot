
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    useNavigate
} from "react-router-dom";

import { useState } from "react";

import {
    LayoutDashboard,
    BriefcaseBusiness,
    FileText,
    LogOut,
    Sparkles,
    Target,
    CheckCircle,
    AlertCircle,
    LoaderCircle,
    Upload
} from "lucide-react";

import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import API from "./services/api";


function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    // Job Matcher States
    const [jobDescription, setJobDescription] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Resume Analyzer States
    const [resumeFile, setResumeFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [resumeUploaded, setResumeUploaded] = useState(false);
    const [resumeAnalysis, setResumeAnalysis] = useState(null);
    const [resumeError, setResumeError] = useState("");
    const [resumeSuccess, setResumeSuccess] = useState("");

    // Logout
    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    // Upload Resume
    const handleResumeUpload = async (e) => {
        e.preventDefault();

        if (!resumeFile) {
            setResumeError("Please select a PDF resume.");
            return;
        }

        if (resumeFile.type !== "application/pdf") {
            setResumeError("Only PDF files are allowed.");
            return;
        }

        if (resumeFile.size > 5 * 1024 * 1024) {
            setResumeError("File size must be less than 5 MB.");
            return;
        }

        const formData = new FormData();
        formData.append("resume", resumeFile);

        try {
            setUploading(true);
            setResumeError("");
            setResumeSuccess("");
            setResumeAnalysis(null);
            setResumeUploaded(false);

            await API.post("/resume", formData);

            setResumeUploaded(true);
            setResumeSuccess("Resume uploaded successfully!");

        } catch (err) {
            setResumeError(
                err.response?.data?.message ||
                "Resume upload failed. Please try again."
            );
        } finally {
            setUploading(false);
        }
    };

    // Analyze Resume
    const handleResumeAnalysis = async () => {
        try {
            setAnalyzing(true);
            setResumeError("");
            setResumeSuccess("");
            setResumeAnalysis(null);

            const response = await API.post("/resume/analyze");

            setResumeAnalysis(response.data.analysis);

        } catch (err) {
            setResumeError(
                err.response?.data?.message ||
                "Resume analysis failed. Please try again."
            );
        } finally {
            setAnalyzing(false);
        }
    };

    // Job Description Matching
    const handleJobMatch = async (e) => {
        e.preventDefault();

        if (!jobDescription.trim()) {
            setError("Please enter a job description.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setResult(null);

            const response = await API.post("/resume/match", {
                jobDescription
            });

            setResult(response.data.result);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Job matching failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#080b12] text-white flex">

            {/* Sidebar */}
            <aside className="w-64 hidden md:flex flex-col border-r border-gray-800 p-6">

                <h1 className="text-xl font-bold text-cyan-400">
                    <Sparkles className="inline mr-2" size={22} />
                    Career Copilot
                </h1>

                <nav className="mt-12 space-y-4">

                    <div className="flex items-center gap-3 bg-cyan-400/10 text-cyan-400 p-3 rounded-lg">
                        <LayoutDashboard size={19} />
                        Dashboard
                    </div>

                    <a
                        href="#resume-analyzer"
                        className="flex items-center gap-3 text-gray-400 hover:text-cyan-400 p-3 rounded-lg"
                    >
                        <FileText size={19} />
                        Resume Analyzer
                    </a>

                    <a
                        href="#job-matcher"
                        className="flex items-center gap-3 text-gray-400 hover:text-cyan-400 p-3 rounded-lg"
                    >
                        <BriefcaseBusiness size={19} />
                        Job Matcher
                    </a>

                </nav>

                <div className="mt-auto">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 text-red-400 hover:text-red-300"
                    >
                        <LogOut size={19} />
                        Logout
                    </button>
                </div>

            </aside>

            {/* Main Content */}
            <main className="flex-1 p-6 md:p-10">

                {/* Header */}
                <header className="flex justify-between items-center mb-10">

                    <div>
                        <h2 className="text-2xl font-bold">
                            Dashboard
                        </h2>

                        <p className="text-gray-400 mt-1">
                            Welcome back, {user?.name}!
                        </p>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-2">
                        <span className="text-cyan-400 font-semibold">
                            AI Powered
                        </span>
                    </div>

                </header>

                {/* Welcome Card */}
                <section className="bg-gradient-to-r from-cyan-500/20 to-blue-600/10 border border-cyan-500/20 rounded-2xl p-7 mb-8">

                    <div className="flex items-center gap-3 mb-3">
                        <Sparkles className="text-cyan-400" size={25} />

                        <h2 className="text-xl font-bold">
                            Your AI Career Assistant
                        </h2>
                    </div>

                    <p className="text-gray-300">
                        Analyze your resume, compare job descriptions
                        and discover the skills you need to improve.
                    </p>

                </section>

                {/* Resume Analyzer */}
                <section
                    id="resume-analyzer"
                    className="bg-[#111827] border border-gray-800 rounded-2xl p-6 mb-8"
                >

                    <div className="flex items-center gap-3 mb-5">

                        <FileText className="text-cyan-400" size={25} />

                        <div>
                            <h2 className="text-xl font-bold">
                                AI Resume Analyzer
                            </h2>

                            <p className="text-sm text-gray-400">
                                Upload your resume and get AI-powered feedback.
                            </p>
                        </div>

                    </div>

                    {/* Upload Form */}
                    <form onSubmit={handleResumeUpload}>

                        <label className="block text-sm font-medium mb-3">
                            Upload Your Resume (PDF)
                        </label>

                        <div className="border-2 border-dashed border-gray-700 hover:border-cyan-400 rounded-xl p-6 text-center">

                            <Upload
                                className="mx-auto text-cyan-400 mb-3"
                                size={30}
                            />

                            <input
                                type="file"
                                accept=".pdf,application/pdf"
                                onChange={(e) => {
                                    setResumeFile(e.target.files[0] || null);
                                    setResumeError("");
                                    setResumeSuccess("");
                                }}
                                className="w-full text-sm text-gray-300"
                            />

                            <p className="text-gray-500 text-xs mt-3">
                                PDF only • Maximum file size 5 MB
                            </p>

                            {resumeFile && (
                                <p className="text-cyan-400 mt-3 text-sm">
                                    Selected: {resumeFile.name}
                                </p>
                            )}

                        </div>

                        <button
                            type="submit"
                            disabled={uploading || analyzing}
                            className="mt-5 bg-cyan-400 hover:bg-cyan-300 text-black font-bold px-6 py-3 rounded-xl flex items-center gap-2 disabled:opacity-50"
                        >
                            {uploading ? (
                                <>
                                    <LoaderCircle className="animate-spin" size={18} />
                                    Uploading...
                                </>
                            ) : (
                                <>
                                    <Upload size={18} />
                                    Upload Resume
                                </>
                            )}
                        </button>

                    </form>

                    {/* Upload Status */}
                    {resumeSuccess && (
                        <p className="text-green-400 mt-4 text-sm">
                            <CheckCircle className="inline mr-2" size={17} />
                            {resumeSuccess}
                        </p>
                    )}

                    {resumeError && (
                        <p className="text-red-400 mt-4 text-sm">
                            <AlertCircle className="inline mr-2" size={17} />
                            {resumeError}
                        </p>
                    )}

                    {/* Analyze Button */}
                    <div className="mt-5">

                        <button
                            onClick={handleResumeAnalysis}
                            disabled={analyzing || uploading}
                            className="border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black px-6 py-3 rounded-xl font-bold flex items-center gap-2 disabled:opacity-50"
                        >
                            {analyzing ? (
                                <>
                                    <LoaderCircle className="animate-spin" size={18} />
                                    Analyzing Resume...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={18} />
                                    Analyze My Resume
                                </>
                            )}
                        </button>

                        {!resumeUploaded && (
                            <p className="text-gray-500 text-xs mt-2">
                                Upload your resume before starting the analysis.
                            </p>
                        )}

                    </div>

                    {/* Resume Analysis Results */}
                    {resumeAnalysis && (
                        <div className="mt-8 border-t border-gray-800 pt-6">

                            <h3 className="text-2xl font-bold text-cyan-400 mb-6">
                                Resume Analysis Results
                            </h3>

                            <div className="bg-[#080b12] rounded-xl p-6 mb-6">

                                <p className="text-gray-400 mb-2">
                                    Overall Resume Score
                                </p>

                                <p className="text-5xl font-bold text-cyan-400">
                                    {resumeAnalysis.score}/100
                                </p>

                                <div className="w-full bg-gray-700 h-3 rounded-full mt-5">
                                    <div
                                        className="bg-cyan-400 h-3 rounded-full"
                                        style={{
                                            width: `${Math.min(100, Math.max(0, Number(resumeAnalysis.score) || 0))}%`
                                        }}
                                    />
                                </div>

                            </div>

                            <div className="grid md:grid-cols-2 gap-5">

                                <ResultList
                                    title="Strengths"
                                    items={resumeAnalysis.strengths}
                                    color="text-green-400"
                                    icon={<CheckCircle size={18} />}
                                />

                                <ResultList
                                    title="Weaknesses"
                                    items={resumeAnalysis.weaknesses}
                                    color="text-yellow-400"
                                    icon={<AlertCircle size={18} />}
                                />

                                <ResultList
                                    title="Missing Skills"
                                    items={resumeAnalysis.missingSkills}
                                    color="text-red-400"
                                    icon={<Target size={18} />}
                                />

                                <ResultList
                                    title="Suggestions"
                                    items={resumeAnalysis.suggestions}
                                    color="text-cyan-400"
                                    icon={<Sparkles size={18} />}
                                />

                            </div>

                        </div>
                    )}

                </section>

                {/* Job Matcher */}
                <section
                    id="job-matcher"
                    className="bg-[#111827] border border-gray-800 rounded-2xl p-6"
                >

                    <div className="flex items-center gap-3 mb-5">

                        <BriefcaseBusiness
                            className="text-cyan-400"
                            size={25}
                        />

                        <div>
                            <h2 className="text-xl font-bold">
                                AI Job Description Matcher
                            </h2>

                            <p className="text-sm text-gray-400">
                                Compare your uploaded resume with a target job.
                            </p>
                        </div>

                    </div>

                    <form onSubmit={handleJobMatch}>

                        <label className="block text-sm font-medium mb-3">
                            Paste Job Description
                        </label>

                        <textarea
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                            placeholder="Paste the complete job description here..."
                            rows={8}
                            className="w-full bg-[#080b12] border border-gray-700 rounded-xl p-4 text-white outline-none focus:border-cyan-400 resize-y"
                        />

                        {error && (
                            <p className="text-red-400 mt-3 text-sm">
                                <AlertCircle className="inline mr-2" size={16} />
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-5 bg-cyan-400 hover:bg-cyan-300 text-black font-bold px-6 py-3 rounded-xl flex items-center gap-2 disabled:opacity-50"
                        >
                            {loading ? (
                                <>
                                    <LoaderCircle className="animate-spin" size={18} />
                                    Analyzing...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={18} />
                                    Analyze Job Match
                                </>
                            )}
                        </button>

                    </form>

                    {/* Job Matching Results */}
                    {result && (
                        <section className="mt-8 border-t border-gray-800 pt-6">

                            <h2 className="text-xl font-bold mb-6">
                                <Target className="inline text-cyan-400 mr-2" />
                                Your Job Match Results
                            </h2>

                            <div className="bg-[#080b12] rounded-xl p-6 mb-6">

                                <p className="text-gray-400 mb-2">
                                    Resume Match Score
                                </p>

                                <p className="text-5xl font-bold text-cyan-400">
                                    {result.matchScore}%
                                </p>

                                <div className="w-full bg-gray-700 h-3 rounded-full mt-4">

                                    <div
                                        className="bg-cyan-400 h-3 rounded-full"
                                        style={{
                                            width: `${Math.min(100, Math.max(0, Number(result.matchScore) || 0))}%`
                                        }}
                                    />

                                </div>

                            </div>

                            <div className="grid md:grid-cols-2 gap-6">

                                <ResultList
                                    title="Matching Skills"
                                    items={result.matchingSkills}
                                    color="text-green-400"
                                    icon={<CheckCircle size={18} />}
                                />

                                <ResultList
                                    title="Missing Skills"
                                    items={result.missingSkills}
                                    color="text-red-400"
                                    icon={<AlertCircle size={18} />}
                                />

                                <ResultList
                                    title="Strengths"
                                    items={result.strengths}
                                    color="text-cyan-400"
                                />

                                <ResultList
                                    title="Weaknesses"
                                    items={result.weaknesses}
                                    color="text-yellow-400"
                                />

                            </div>

                            <div className="mt-8">

                                <ResultList
                                    title="AI Recommendations"
                                    items={result.recommendations}
                                    color="text-cyan-400"
                                    icon={<Sparkles size={18} />}
                                />

                            </div>

                        </section>
                    )}

                </section>

            </main>

        </div>
    );
}


// Reusable Results Component
function ResultList({ title, items, color, icon }) {
    return (
        <div className="bg-[#080b12] border border-gray-800 rounded-xl p-5">

            <h3 className={`font-semibold mb-4 flex items-center gap-2 ${color}`}>
                {icon}
                {title}
            </h3>

            {Array.isArray(items) && items.length > 0 ? (

                <ul className="space-y-3">

                    {items.map((item, index) => (
                        <li
                            key={index}
                            className="text-gray-300 text-sm"
                        >
                            • {item}
                        </li>
                    ))}

                </ul>

            ) : (

                <p className="text-gray-500 text-sm">
                    No information available.
                </p>

            )}

        </div>
    );
}


// Main App
function App() {
    return (
        <AuthProvider>

            <BrowserRouter>

                <Routes>

                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/register"
                        element={<Register />}
                    />

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="*"
                        element={<Navigate to="/dashboard" replace />}
                    />

                </Routes>

            </BrowserRouter>

        </AuthProvider>
    );
}

export default App;
