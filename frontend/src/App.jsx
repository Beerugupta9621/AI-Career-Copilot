
import { useState } from "react";

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    useNavigate
} from "react-router-dom";

import {
    LayoutDashboard,
    FileText,
    BriefcaseBusiness,
    LogOut,
    Sparkles,
    Target,
    TrendingUp,
    Upload,
    CheckCircle2,
    AlertCircle,
    LoaderCircle,
    Menu,
    X,
    ChevronRight,
    ShieldCheck,
    Zap,
    FileCheck2,
    ArrowUpRight,
    GraduationCap
} from "lucide-react";

import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import API from "./services/api";


function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [menuOpen, setMenuOpen] = useState(false);

    // Resume states
    const [resumeFile, setResumeFile] = useState(null);
    const [resumeUploaded, setResumeUploaded] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [resumeAnalysis, setResumeAnalysis] = useState(null);
    const [resumeError, setResumeError] = useState("");
    const [resumeSuccess, setResumeSuccess] = useState("");

    // Job matching states
    const [jobDescription, setJobDescription] = useState("");
    const [matching, setMatching] = useState(false);
    const [jobResult, setJobResult] = useState(null);
    const [jobError, setJobError] = useState("");

    // Interview preparation states
    const [interviewRole, setInterviewRole] = useState("");
    const [interviewDifficulty, setInterviewDifficulty] = useState("Intermediate");
    const [interviewQuestions, setInterviewQuestions] = useState([]);
    const [generatingInterview, setGeneratingInterview] = useState(false);
    const [interviewError, setInterviewError] = useState("");

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        setMenuOpen(false);
    };

    // Upload resume
    const handleResumeUpload = async (e) => {
        e.preventDefault();

        setResumeError("");
        setResumeSuccess("");

        if (!resumeFile) {
            setResumeError("Please select your PDF resume first.");
            return;
        }

        if (resumeFile.type !== "application/pdf") {
            setResumeError("Please upload a PDF file.");
            return;
        }

        if (resumeFile.size > 5 * 1024 * 1024) {
            setResumeError("File size must not exceed 5 MB.");
            return;
        }

        const formData = new FormData();
        formData.append("resume", resumeFile);

        try {
            setUploading(true);
            setResumeAnalysis(null);
            setResumeUploaded(false);

            await API.post("/resume", formData);

            setResumeUploaded(true);
            setResumeSuccess("Your resume has been uploaded successfully.");

        } catch (error) {
            setResumeError(
                error.response?.data?.message ||
                "Unable to upload resume. Please try again."
            );
        } finally {
            setUploading(false);
        }
    };

    // Analyze resume
    const handleResumeAnalysis = async () => {
        if (!resumeUploaded) {
            setResumeError("Please upload your resume before analyzing it.");
            return;
        }

        try {
            setAnalyzing(true);
            setResumeError("");
            setResumeAnalysis(null);

            const response = await API.post("/resume/analyze");

            setResumeAnalysis(response.data.analysis);

        } catch (error) {
            setResumeError(
                error.response?.data?.message ||
                "Resume analysis failed. Please try again."
            );
        } finally {
            setAnalyzing(false);
        }
    };

    // Match resume with job
    const handleJobMatch = async (e) => {
        e.preventDefault();

        if (!jobDescription.trim()) {
            setJobError("Please enter a job description.");
            return;
        }

        try {
            setMatching(true);
            setJobError("");
            setJobResult(null);

            const response = await API.post("/resume/match", {
                jobDescription
            });

            setJobResult(response.data.result);

        } catch (error) {
            setJobError(
                error.response?.data?.message ||
                "Job matching failed. Please try again."
            );
        } finally {
            setMatching(false);
        }
    };

    // Generate interview questions
    const handleInterviewGenerate = async (e) => {
        e.preventDefault();

        if (!interviewRole.trim()) {
            setInterviewError("Please enter a job role.");
            return;
        }

        try {
            setGeneratingInterview(true);
            setInterviewError("");
            setInterviewQuestions([]);

            const response = await API.post("/interview/generate", {
                role: interviewRole,
                difficulty: interviewDifficulty
            });

            setInterviewQuestions(response.data.questions || []);

        } catch (error) {
            setInterviewError(
                error.response?.data?.message ||
                "Unable to generate interview questions. Please try again."
            );
        } finally {
            setGeneratingInterview(false);
        }
    };

    const displayName = user?.name?.split(" ")[0] || "there";

    return (
        <div className="min-h-screen bg-[#080c16] text-slate-100">

            {/* Sidebar overlay */}
            {menuOpen && (
                <div
                    className="fixed inset-0 bg-black/70 z-40"
                    onClick={() => setMenuOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed top-0 left-0 z-50 h-screen w-[260px] bg-[#0d1422] border-r border-white/[0.06] flex flex-col transition-transform duration-300 ${
                    menuOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >

                {/* Brand */}
                <div className="h-[76px] px-6 flex items-center justify-between border-b border-white/[0.06]">

                    <div className="flex items-center gap-3">

                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                            <Sparkles size={21} className="text-white" />
                        </div>

                        <div>
                            <h1 className="font-bold text-[17px] tracking-tight">
                                Career<span className="text-cyan-400">Copilot</span>
                            </h1>

                            <p className="text-[9px] tracking-[2px] text-slate-500 uppercase mt-0.5">
                                AI Career Platform
                            </p>
                        </div>

                    </div>

                    <button
                        type="button"
                        onClick={() => setMenuOpen(false)}
                        className="text-slate-400 hover:text-white transition"
                        aria-label="Close navigation menu"
                    >
                        <X size={20} />
                    </button>

                </div>

                {/* Navigation */}
                <div className="px-4 pt-8">

                    <p className="text-[10px] text-slate-500 uppercase tracking-[2px] font-bold px-3 mb-4">
                        Workspace
                    </p>

                    <nav className="space-y-1">

                        <SidebarButton
                            icon={<LayoutDashboard size={19} />}
                            label="Dashboard"
                            active
                            onClick={() => scrollToSection("dashboard")}
                        />

                        <SidebarButton
                            icon={<FileText size={19} />}
                            label="Resume Analyzer"
                            onClick={() => scrollToSection("resume-analyzer")}
                        />

                        <SidebarButton
                            icon={<BriefcaseBusiness size={19} />}
                            label="Job Matcher"
                            onClick={() => scrollToSection("job-matcher")}
                        />

                        <SidebarButton
                            icon={<GraduationCap size={19} />}
                            label="Interview Prep"
                            onClick={() => scrollToSection("interview-prep")}
                        />

                    </nav>

                </div>

                {/* Sidebar bottom */}
                <div className="mt-auto p-4">

                    <div className="rounded-2xl border border-cyan-400/10 bg-gradient-to-br from-cyan-400/[0.10] to-blue-500/[0.04] p-4 mb-5">

                        <div className="w-9 h-9 rounded-xl bg-cyan-400/10 flex items-center justify-center text-cyan-400 mb-3">
                            <Zap size={19} />
                        </div>

                        <h3 className="text-sm font-semibold">
                            Grow with intelligence
                        </h3>

                        <p className="text-xs text-slate-400 leading-relaxed mt-2">
                            Turn your career goals into actionable steps with AI.
                        </p>

                    </div>

                    <div className="border-t border-white/[0.06] pt-4 flex items-center gap-3">

                        <div className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center font-bold">
                            {user?.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>

                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold truncate">
                                {user?.name || "User"}
                            </p>

                            <p className="text-[11px] text-slate-500">
                                Personal Workspace
                            </p>
                        </div>

                        <button
                            onClick={handleLogout}
                            title="Logout"
                            className="text-slate-500 hover:text-red-400 transition"
                        >
                            <LogOut size={19} />
                        </button>

                    </div>

                </div>

            </aside>

            {/* Main area */}
            <main className="w-full min-w-0 min-h-screen">

                {/* Top navigation */}
                <header className="h-[76px] sticky top-0 z-30 bg-[#080c16]/90 backdrop-blur-xl border-b border-white/[0.06] px-5 md:px-8 flex items-center justify-between">

                    <div className="flex items-center gap-4">

                        <button
                            type="button"
                            onClick={() => setMenuOpen(true)}
                            className="flex items-center justify-center w-10 h-10 shrink-0 rounded-lg text-slate-300 hover:bg-white/10 transition"
                            aria-label="Open navigation menu"
                            aria-expanded={menuOpen}
                        >
                            <Menu size={23} />
                        </button>

                        <div>
                            <p className="text-sm font-semibold">
                                Overview
                            </p>

                            <p className="text-[11px] text-slate-500">
                                Your career command center
                            </p>
                        </div>

                    </div>

                    <div className="flex items-center gap-2 bg-[#111b2b] border border-white/[0.06] px-3 py-2 rounded-full">

                        <span className="w-2 h-2 bg-emerald-400 rounded-full" />

                        <span className="text-xs text-slate-400">
                            AI Services
                        </span>

                        <span className="text-xs text-emerald-400 font-medium">
                            Ready
                        </span>

                    </div>

                </header>

                {/* Dashboard content */}
                <div className="w-full max-w-[1440px] mx-auto px-5 py-8 md:px-8 lg:px-10">

                    {/* Heading */}
                    <section id="dashboard" className="scroll-mt-24 mb-8">

                        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">

                            <div>

                                <p className="text-cyan-400 text-[11px] font-bold tracking-[2px] uppercase mb-3">
                                    PERSONAL WORKSPACE
                                </p>

                                <h2 className="text-3xl md:text-[38px] font-bold tracking-tight">
                                    Welcome back, {displayName}.
                                </h2>

                                <p className="text-slate-400 text-sm mt-3">
                                    Your next career opportunity starts with better preparation.
                                </p>

                            </div>

                            <div className="flex items-center gap-2 text-xs text-slate-400">
                                <ShieldCheck size={17} className="text-cyan-400" />
                                Your personal AI career assistant
                            </div>

                        </div>

                    </section>

                    {/* Hero */}
                    <section className="relative overflow-hidden rounded-3xl border border-cyan-400/15 bg-gradient-to-br from-[#112b42] via-[#111b34] to-[#211a3c] p-7 md:p-10 mb-8">

                        <div className="absolute -right-20 -top-24 w-80 h-80 bg-cyan-400/10 rounded-full blur-[90px]" />

                        <div className="absolute right-20 bottom-[-150px] w-80 h-80 bg-violet-500/10 rounded-full blur-[100px]" />

                        <div className="relative max-w-2xl">

                            <div className="inline-flex items-center gap-2 bg-cyan-400/10 border border-cyan-400/20 rounded-full px-3 py-1.5 text-[10px] font-bold tracking-wider text-cyan-300 mb-5">
                                <Sparkles size={13} />
                                YOUR AI CAREER ASSISTANT
                            </div>

                            <h2 className="text-2xl md:text-[36px] leading-tight font-bold">
                                Build your potential.
                                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400">
                                    Accelerate your career.
                                </span>
                            </h2>

                            <p className="text-slate-400 text-sm md:text-base leading-relaxed mt-4 max-w-xl">
                                Get intelligent resume feedback, identify skill gaps and prepare for your next interview with AI.
                            </p>

                            <div className="flex flex-wrap gap-3 mt-7">

                                <button
                                    onClick={() => scrollToSection("resume-analyzer")}
                                    className="bg-cyan-400 hover:bg-cyan-300 text-[#06111c] px-5 py-3 rounded-xl text-sm font-bold flex items-center gap-2 transition"
                                >
                                    Analyze Resume
                                    <ChevronRight size={17} />
                                </button>

                                <button
                                    onClick={() => scrollToSection("interview-prep")}
                                    className="bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 px-5 py-3 rounded-xl text-sm font-semibold transition"
                                >
                                    Prepare for Interview
                                </button>

                            </div>

                        </div>

                        <div className="hidden xl:flex absolute right-16 top-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-cyan-300/10 items-center justify-center">

                            <div className="w-36 h-36 rounded-full border border-cyan-300/20 flex items-center justify-center">

                                <div className="w-24 h-24 rounded-3xl bg-cyan-400/10 border border-cyan-300/20 flex items-center justify-center">
                                    <Sparkles size={42} className="text-cyan-300" />
                                </div>

                            </div>

                        </div>

                    </section>

                    {/* Overview cards */}
                    <section className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-10">

                        <FeatureCard
                            icon={<FileText size={21} />}
                            label="RESUME INTELLIGENCE"
                            title="Resume Analysis"
                            description="Understand your resume strengths and improvement areas."
                            onClick={() => scrollToSection("resume-analyzer")}
                        />

                        <FeatureCard
                            icon={<Target size={21} />}
                            label="JOB COMPATIBILITY"
                            title="Job Matching"
                            description="Compare your profile with your target job requirements."
                            onClick={() => scrollToSection("job-matcher")}
                        />

                        <FeatureCard
                            icon={<GraduationCap size={21} />}
                            label="INTERVIEW PREPARATION"
                            title="AI Interview Prep"
                            description="Generate role-specific interview questions and sample answers."
                            onClick={() => scrollToSection("interview-prep")}
                        />

                    </section>

                    {/* Resume analyzer */}
                    <section
                        id="resume-analyzer"
                        className="scroll-mt-24 bg-[#101827] border border-white/[0.07] rounded-3xl p-6 md:p-8 mb-8"
                    >

                        <SectionHeading
                            icon={<FileCheck2 size={22} />}
                            eyebrow="DOCUMENT INTELLIGENCE"
                            title="AI Resume Analyzer"
                            description="Upload your resume and receive detailed AI-powered feedback."
                        />

                        <form onSubmit={handleResumeUpload} className="mt-8">

                            <div className="border border-dashed border-slate-600 hover:border-cyan-400/60 bg-[#0a1220] rounded-2xl p-7 md:p-10 text-center transition">

                                <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 flex items-center justify-center mx-auto mb-4">
                                    <Upload size={26} className="text-cyan-400" />
                                </div>

                                <h3 className="font-semibold text-lg">
                                    Upload your resume
                                </h3>

                                <p className="text-sm text-slate-500 mt-2">
                                    Choose your latest resume in PDF format.
                                </p>

                                <label className="inline-flex cursor-pointer bg-white/[0.06] hover:bg-white/[0.10] border border-white/10 rounded-xl px-5 py-3 text-sm font-semibold mt-5 transition">

                                    Browse Files

                                    <input
                                        type="file"
                                        accept=".pdf,application/pdf"
                                        className="hidden"
                                        onChange={(e) => {
                                            setResumeFile(e.target.files[0] || null);
                                            setResumeError("");
                                            setResumeSuccess("");
                                            setResumeUploaded(false);
                                            setResumeAnalysis(null);
                                        }}
                                    />

                                </label>

                                {resumeFile && (
                                    <div className="mt-5 flex items-center justify-center gap-2 text-cyan-300 text-sm">
                                        <FileText size={17} />
                                        <span className="break-all">
                                            {resumeFile.name}
                                        </span>
                                    </div>
                                )}

                                <p className="text-xs text-slate-600 mt-4">
                                    PDF format · Maximum file size 5 MB
                                </p>

                            </div>

                            <button
                                type="submit"
                                disabled={uploading || analyzing}
                                className="mt-5 w-full sm:w-auto bg-cyan-400 hover:bg-cyan-300 text-[#06111c] rounded-xl px-6 py-3 text-sm font-bold flex justify-center items-center gap-2 disabled:opacity-50 transition"
                            >

                                {uploading ? (
                                    <>
                                        <LoaderCircle size={18} className="animate-spin" />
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

                        {resumeSuccess && (
                            <div className="mt-5 rounded-xl bg-emerald-400/10 border border-emerald-400/20 p-4 text-sm text-emerald-400">
                                <CheckCircle2 className="inline mr-2" size={18} />
                                {resumeSuccess}
                            </div>
                        )}

                        {resumeError && (
                            <div className="mt-5 rounded-xl bg-red-400/10 border border-red-400/20 p-4 text-sm text-red-400">
                                <AlertCircle className="inline mr-2" size={18} />
                                {resumeError}
                            </div>
                        )}

                        <div className="mt-7 pt-7 border-t border-white/[0.06] flex flex-col md:flex-row md:items-center justify-between gap-5">

                            <div>
                                <h3 className="font-semibold text-base">
                                    Ready to understand your resume?
                                </h3>

                                <p className="text-xs text-slate-500 mt-2">
                                    Generate a personalized assessment of your profile.
                                </p>
                            </div>

                            <button
                                onClick={handleResumeAnalysis}
                                disabled={analyzing || uploading || !resumeUploaded}
                                className="bg-gradient-to-r from-cyan-400 to-blue-500 hover:opacity-90 text-[#06111c] px-6 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-40 transition"
                            >

                                {analyzing ? (
                                    <>
                                        <LoaderCircle size={18} className="animate-spin" />
                                        Analyzing Resume...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles size={18} />
                                        Analyze My Resume
                                    </>
                                )}

                            </button>

                        </div>

                        {/* Resume results */}
                        {resumeAnalysis && (
                            <div className="mt-8 pt-7 border-t border-white/[0.06]">

                                <h3 className="text-xl font-bold mb-6">
                                    Resume Analysis Report
                                </h3>

                                <div className="bg-[#0a1220] border border-cyan-400/10 rounded-2xl p-6 mb-6">

                                    <p className="text-sm text-slate-400">
                                        Overall Resume Score
                                    </p>

                                    <div className="flex items-end gap-2 mt-3">

                                        <span className="text-5xl font-bold text-cyan-400">
                                            {resumeAnalysis.score ?? "—"}
                                        </span>

                                        <span className="text-slate-500 mb-1">
                                            / 100
                                        </span>

                                    </div>

                                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mt-5">

                                        <div
                                            className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all"
                                            style={{
                                                width: `${Math.min(100, Math.max(0, Number(resumeAnalysis.score) || 0))}%`
                                            }}
                                        />

                                    </div>

                                </div>

                                <div className="grid md:grid-cols-2 gap-5">

                                    <ResultCard
                                        title="Strengths"
                                        items={resumeAnalysis.strengths}
                                        color="text-emerald-400"
                                    />

                                    <ResultCard
                                        title="Weaknesses"
                                        items={resumeAnalysis.weaknesses}
                                        color="text-amber-400"
                                    />

                                    <ResultCard
                                        title="Missing Skills"
                                        items={resumeAnalysis.missingSkills}
                                        color="text-rose-400"
                                    />

                                    <ResultCard
                                        title="Suggestions"
                                        items={resumeAnalysis.suggestions}
                                        color="text-cyan-400"
                                    />

                                </div>

                            </div>
                        )}

                    </section>

                    {/* Job matcher */}
                    <section
                        id="job-matcher"
                        className="scroll-mt-24 bg-[#101827] border border-white/[0.07] rounded-3xl p-6 md:p-8 mb-8"
                    >

                        <SectionHeading
                            icon={<BriefcaseBusiness size={22} />}
                            eyebrow="CAREER COMPATIBILITY"
                            title="AI Job Matcher"
                            description="Discover how closely your resume matches a target opportunity."
                        />

                        <form onSubmit={handleJobMatch} className="mt-8">

                            <label className="block text-sm font-semibold mb-3">
                                Job Description
                            </label>

                            <textarea
                                value={jobDescription}
                                onChange={(e) => setJobDescription(e.target.value)}
                                placeholder="Paste the job description here. Include responsibilities, required skills, experience and qualifications..."
                                rows={8}
                                className="w-full bg-[#0a1220] border border-white/[0.08] focus:border-cyan-400/60 rounded-2xl p-5 text-sm text-white placeholder-slate-600 outline-none resize-y transition"
                            />

                            {jobError && (
                                <p className="text-sm text-red-400 mt-3">
                                    <AlertCircle className="inline mr-2" size={16} />
                                    {jobError}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={matching}
                                className="mt-5 bg-gradient-to-r from-cyan-400 to-blue-500 hover:opacity-90 text-[#06111c] px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 disabled:opacity-50 transition"
                            >

                                {matching ? (
                                    <>
                                        <LoaderCircle size={18} className="animate-spin" />
                                        Analyzing Compatibility...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles size={18} />
                                        Analyze Job Match
                                    </>
                                )}

                            </button>

                        </form>

                        {/* Job results */}
                        {jobResult && (
                            <div className="mt-8 pt-7 border-t border-white/[0.06]">

                                <h3 className="text-xl font-bold mb-6">
                                    Job Compatibility Report
                                </h3>

                                <div className="bg-[#0a1220] border border-cyan-400/10 rounded-2xl p-6 mb-6">

                                    <p className="text-sm text-slate-400">
                                        Your Match Score
                                    </p>

                                    <div className="flex items-end gap-3 mt-3">

                                        <span className="text-5xl font-bold text-cyan-400">
                                            {jobResult.matchScore ?? "—"}
                                        </span>

                                        <span className="text-slate-500 mb-1">
                                            %
                                        </span>

                                    </div>

                                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mt-5">

                                        <div
                                            className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
                                            style={{
                                                width: `${Math.min(100, Math.max(0, Number(jobResult.matchScore) || 0))}%`
                                            }}
                                        />

                                    </div>

                                </div>

                                <div className="grid md:grid-cols-2 gap-5">

                                    <ResultCard
                                        title="Matching Skills"
                                        items={jobResult.matchingSkills}
                                        color="text-emerald-400"
                                    />

                                    <ResultCard
                                        title="Missing Skills"
                                        items={jobResult.missingSkills}
                                        color="text-rose-400"
                                    />

                                    <ResultCard
                                        title="Strengths"
                                        items={jobResult.strengths}
                                        color="text-cyan-400"
                                    />

                                    <ResultCard
                                        title="Weaknesses"
                                        items={jobResult.weaknesses}
                                        color="text-amber-400"
                                    />

                                </div>

                                <div className="mt-5">
                                    <ResultCard
                                        title="AI Recommendations"
                                        items={jobResult.recommendations}
                                        color="text-cyan-400"
                                    />
                                </div>

                            </div>
                        )}

                    </section>

                    {/* Interview preparation */}
                    <section
                        id="interview-prep"
                        className="scroll-mt-24 bg-[#101827] border border-white/[0.07] rounded-3xl p-6 md:p-8 mb-10"
                    >

                        <SectionHeading
                            icon={<GraduationCap size={22} />}
                            eyebrow="INTERVIEW PREPARATION"
                            title="AI Interview Question Generator"
                            description="Generate role-specific interview questions with sample answers using AI."
                        />

                        <form onSubmit={handleInterviewGenerate} className="mt-8">

                            <div className="grid md:grid-cols-2 gap-5">

                                <div>
                                    <label className="block text-sm font-semibold mb-3">
                                        Target Job Role
                                    </label>

                                    <input
                                        type="text"
                                        value={interviewRole}
                                        onChange={(e) => setInterviewRole(e.target.value)}
                                        placeholder="e.g. MERN Stack Developer"
                                        className="w-full bg-[#0a1220] border border-white/[0.08] focus:border-cyan-400/60 rounded-xl p-4 text-sm text-white placeholder-slate-600 outline-none transition"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold mb-3">
                                        Difficulty Level
                                    </label>

                                    <select
                                        value={interviewDifficulty}
                                        onChange={(e) => setInterviewDifficulty(e.target.value)}
                                        className="w-full bg-[#0a1220] border border-white/[0.08] focus:border-cyan-400/60 rounded-xl p-4 text-sm text-white outline-none transition"
                                    >
                                        <option value="Beginner">Beginner</option>
                                        <option value="Intermediate">Intermediate</option>
                                        <option value="Advanced">Advanced</option>
                                    </select>
                                </div>

                            </div>

                            {interviewError && (
                                <div className="mt-5 rounded-xl bg-red-400/10 border border-red-400/20 p-4 text-sm text-red-400">
                                    <AlertCircle className="inline mr-2" size={17} />
                                    {interviewError}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={generatingInterview}
                                className="mt-6 bg-gradient-to-r from-cyan-400 to-blue-500 hover:opacity-90 text-[#06111c] px-6 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-50 transition"
                            >

                                {generatingInterview ? (
                                    <>
                                        <LoaderCircle size={18} className="animate-spin" />
                                        Generating Questions...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles size={18} />
                                        Generate Interview Questions
                                    </>
                                )}

                            </button>

                        </form>

                        {/* Interview questions */}
                        {interviewQuestions.length > 0 && (
                            <div className="mt-9 pt-7 border-t border-white/[0.06]">

                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">

                                    <div>
                                        <h3 className="text-xl font-bold">
                                            Your Interview Practice Set
                                        </h3>

                                        <p className="text-sm text-slate-500 mt-2">
                                            {interviewRole} · {interviewDifficulty} Level
                                        </p>
                                    </div>

                                    <span className="text-xs text-cyan-300 bg-cyan-400/10 border border-cyan-400/20 rounded-full px-4 py-2 w-fit">
                                        {interviewQuestions.length} Questions
                                    </span>

                                </div>

                                <div className="space-y-5">

                                    {interviewQuestions.map((item, index) => (
                                        <div
                                            key={index}
                                            className="bg-[#0a1220] border border-white/[0.06] rounded-2xl p-5 md:p-6"
                                        >

                                            <div className="flex items-start gap-3">

                                                <span className="w-9 h-9 shrink-0 rounded-xl bg-cyan-400/10 text-cyan-400 flex items-center justify-center text-sm font-bold">
                                                    {index + 1}
                                                </span>

                                                <div className="min-w-0">
                                                    <h4 className="font-semibold text-base leading-relaxed">
                                                        {item.question}
                                                    </h4>

                                                    <div className="mt-5 pt-5 border-t border-white/[0.06]">

                                                        <p className="text-xs font-bold tracking-wider uppercase text-emerald-400 mb-3">
                                                            Sample Answer
                                                        </p>

                                                        <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                                                            {item.answer}
                                                        </p>

                                                    </div>
                                                </div>

                                            </div>

                                        </div>
                                    ))}

                                </div>

                            </div>
                        )}

                    </section>

                    {/* Footer */}
                    <footer className="border-t border-white/[0.06] py-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-slate-600">
                        <p>© 2026 Career Copilot. All rights reserved.</p>
                        <p>Built with AI to move your career forward.</p>
                    </footer>

                </div>

            </main>

        </div>
    );
}


// Sidebar navigation button
function SidebarButton({ icon, label, active, onClick }) {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition ${
                active
                    ? "bg-cyan-400/10 text-cyan-400"
                    : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
            }`}
        >
            {icon}
            {label}
        </button>
    );
}


// Feature card
function FeatureCard({ icon, label, title, description, onClick }) {
    return (
        <button
            onClick={onClick}
            className="text-left bg-[#101827] border border-white/[0.06] hover:border-cyan-400/30 rounded-2xl p-5 transition duration-300 group"
        >

            <div className="flex items-center justify-between">

                <div className="w-11 h-11 rounded-xl bg-cyan-400/10 text-cyan-400 flex items-center justify-center">
                    {icon}
                </div>

                <span className="text-[9px] text-slate-500 tracking-widest">
                    {label}
                </span>

            </div>

            <div className="flex items-center justify-between mt-5">

                <div>
                    <h3 className="font-semibold text-sm">
                        {title}
                    </h3>

                    <p className="text-xs text-slate-500 leading-relaxed mt-2">
                        {description}
                    </p>
                </div>

                <ArrowUpRight
                    size={18}
                    className="text-slate-600 group-hover:text-cyan-400 transition shrink-0 ml-3"
                />

            </div>

        </button>
    );
}


// Section heading
function SectionHeading({ icon, eyebrow, title, description }) {
    return (
        <div className="flex items-start gap-4">

            <div className="w-12 h-12 shrink-0 rounded-xl bg-cyan-400/10 text-cyan-400 flex items-center justify-center">
                {icon}
            </div>

            <div>
                <p className="text-[10px] font-bold tracking-[2px] text-cyan-400 uppercase">
                    {eyebrow}
                </p>

                <h2 className="text-xl md:text-2xl font-bold mt-1">
                    {title}
                </h2>

                <p className="text-sm text-slate-500 mt-2">
                    {description}
                </p>
            </div>

        </div>
    );
}


// Results card
function ResultCard({ title, items, color }) {
    return (
        <div className="bg-[#0a1220] border border-white/[0.06] rounded-2xl p-5">

            <h3 className={`font-semibold text-sm mb-4 ${color}`}>
                {title}
            </h3>

            {Array.isArray(items) && items.length > 0 ? (

                <ul className="space-y-3">

                    {items.map((item, index) => (
                        <li
                            key={index}
                            className="text-sm text-slate-300 leading-relaxed flex gap-3"
                        >
                            <span className="text-slate-600">•</span>
                            <span>{item}</span>
                        </li>
                    ))}

                </ul>

            ) : (

                <p className="text-sm text-slate-600">
                    No information available.
                </p>

            )}

        </div>
    );
}


// Application routes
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
