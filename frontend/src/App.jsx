
import { useState } from "react";
import {
  LayoutDashboard,
  FileText,
  BriefcaseBusiness,
  MessageSquare,
  Map,
  Settings,
  Bell,
  Search,
  ArrowUpRight,
  Sparkles,
  Target,
  TrendingUp,
  Menu,
  X
} from "lucide-react";

function App() {
  const [active, setActive] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Resume Analyzer", icon: FileText },
    { name: "Job Matching", icon: BriefcaseBusiness },
    { name: "Interview Prep", icon: MessageSquare },
    { name: "Career Roadmap", icon: Map },
    { name: "Settings", icon: Settings }
  ];

  const stats = [
    { title: "Resume Score", value: "85%", change: "+12%", icon: FileText },
    { title: "Jobs Matched", value: "24", change: "+8 this week", icon: Target },
    { title: "Interviews Ready", value: "18", change: "+5 generated", icon: MessageSquare }
  ];

  return (
    <div className="min-h-screen bg-[#080b12] text-slate-100 md:flex">

      {sidebarOpen && (
        <button
          aria-label="Close sidebar overlay"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 md:hidden"
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-white/10 bg-[#0c111b] p-6 transition-transform md:static md:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400 text-slate-950">
              <Sparkles size={22} />
            </div>
            <div>
              <h1 className="text-lg font-bold">CareerCopilot</h1>
              <p className="text-xs text-slate-500">AI Career Assistant</p>
            </div>
          </div>
          <button className="md:hidden" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Workspace
        </p>

        <nav className="flex-1 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                onClick={() => {
                  setActive(item.name);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                  active === item.name
                    ? "bg-cyan-400/10 text-cyan-300"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-4">
          <Sparkles className="mb-3 text-cyan-300" size={22} />
          <p className="text-sm font-semibold">Upgrade your career</p>
          <p className="mt-2 text-xs text-slate-400">
            Your AI career journey starts here.
          </p>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-5 md:p-9">
        <header className="mb-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu />
            </button>
            <div>
              <p className="text-sm text-slate-400">Welcome back 👋</p>
              <h2 className="text-2xl font-bold md:text-3xl">{active}</h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button aria-label="Search" className="hidden rounded-xl border border-white/10 p-3 text-slate-400 sm:block">
              <Search size={19} />
            </button>
            <button aria-label="Notifications" className="rounded-xl border border-white/10 p-3 text-slate-400">
              <Bell size={19} />
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-400 font-bold text-slate-950">
              B
            </div>
          </div>
        </header>

        <section className="mb-8 overflow-hidden rounded-3xl border border-cyan-300/20 bg-gradient-to-r from-cyan-500/15 via-blue-500/10 to-transparent p-7 md:p-10">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-2 text-sm font-medium text-cyan-300">
              <Sparkles size={17} />
              AI POWERED CAREER PLATFORM
            </div>
            <h3 className="text-3xl font-bold leading-tight md:text-4xl">
              Build your career with
              <span className="text-cyan-300"> AI intelligence.</span>
            </h3>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Analyze your resume, discover matching jobs, identify skill gaps,
              and prepare for your next interview.
            </p>
            <button
              onClick={() => setActive("Resume Analyzer")}
              className="mt-7 flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
            >
              Analyze my resume <ArrowUpRight size={18} />
            </button>
          </div>
        </section>

        <section className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.title} className="rounded-2xl border border-white/10 bg-[#101722] p-6">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-400">{stat.title}</p>
                  <Icon className="text-cyan-300" size={21} />
                </div>
                <h3 className="mt-5 text-3xl font-bold">{stat.value}</h3>
                <p className="mt-2 flex items-center gap-1 text-xs text-emerald-400">
                  <TrendingUp size={14} /> {stat.change}
                </p>
              </div>
            );
          })}
        </section>

        <section className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#101722] p-6">
            <h3 className="text-lg font-semibold">Your career progress</h3>
            <p className="mt-2 text-sm text-slate-400">Complete your profile to begin.</p>
            <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full w-[35%] rounded-full bg-cyan-400" />
            </div>
            <p className="mt-3 text-xs text-slate-500">35% profile setup (sample UI)</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#101722] p-6">
            <h3 className="text-lg font-semibold">Recent activity</h3>
            <div className="mt-5 flex items-start gap-3">
              <div className="rounded-lg bg-cyan-400/10 p-3 text-cyan-300">
                <FileText size={20} />
              </div>
              <div>
                <p className="text-sm font-medium">Welcome to CareerCopilot</p>
                <p className="mt-1 text-xs text-slate-500">
                  Upload your resume to start your AI career journey.
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-600">
          AI Career Copilot © 2026 · Built with React and GenAI
        </footer>
      </main>
    </div>
  );
}

export default App;
