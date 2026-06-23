import { Link } from 'react-router-dom';
import {
    ArrowRight,
    BarChart3,
    Briefcase,
    CheckCircle,
    FileText,
    Lightbulb,
    LogIn,
    Search,
    ShieldCheck,
    Sparkles,
    Target,
    Upload,
    UserPlus,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const workflow = [
    {
        icon: Upload,
        title: 'Upload your resume',
        text: 'Add a PDF or DOCX resume and let the app extract the important details automatically.',
    },
    {
        icon: Briefcase,
        title: 'Paste the job post',
        text: 'Compare your resume against the exact role you want instead of using generic advice.',
    },
    {
        icon: BarChart3,
        title: 'Get a sharper plan',
        text: 'Review match score, ATS score, keyword gaps, missing skills, and practical suggestions.',
    },
];

const insights = [
    { icon: Target, label: 'Role match score', value: 'AI fit check' },
    { icon: ShieldCheck, label: 'ATS readiness', value: 'Format scan' },
    { icon: Search, label: 'Keyword gaps', value: 'Job aligned' },
    { icon: Lightbulb, label: 'Suggestions', value: 'Actionable edits' },
];

export default function Home() {
    const { isAuthenticated } = useAuth();
    const primaryPath = isAuthenticated ? '/dashboard' : '/register';
    const primaryLabel = isAuthenticated ? 'Open dashboard' : 'Start free scan';

    return (
        <div className="aurora-shell">
            <div className="grid-overlay"></div>

            <header className="relative z-10">
                <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
                    <Link to="/" className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-cyan-300/40 bg-cyan-300/10 text-cyan-200 shadow-lg shadow-cyan-500/20">
                            <Sparkles size={22} />
                        </span>
                        <span>
                            <span className="block text-lg font-black tracking-wide text-white">Resume Analyzer</span>
                            <span className="block text-xs uppercase tracking-[0.28em] text-cyan-200/80">AI Career Lab</span>
                        </span>
                    </Link>

                    <div className="flex items-center gap-3">
                        {isAuthenticated ? (
                            <Link
                                to="/dashboard"
                                className="outline-button flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold"
                            >
                                <BarChart3 size={18} />
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="outline-button hidden items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold sm:flex"
                                >
                                    <LogIn size={18} />
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="neon-button flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold"
                                >
                                    <UserPlus size={18} />
                                    Sign up
                                </Link>
                            </>
                        )}
                    </div>
                </nav>
            </header>

            <main className="relative z-10">
                <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-20">
                    <div className="mx-auto max-w-4xl text-center animate-slide-up">
                        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-lime-300/30 bg-lime-300/10 px-4 py-2 text-sm font-semibold text-lime-200">
                            <CheckCircle size={17} />
                            Resume feedback tuned for real job descriptions
                        </div>

                        <h1 className="text-5xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">
                            AI Resume Analyzer
                        </h1>
                        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                            Turn a resume and a job post into a clear improvement map with match scoring,
                            ATS checks, missing keywords, and focused rewrite suggestions.
                        </p>

                        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <Link
                                to={primaryPath}
                                className="neon-button flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-base font-bold sm:w-auto"
                            >
                                {primaryLabel}
                                <ArrowRight size={20} />
                            </Link>
                            <Link
                                to={isAuthenticated ? '/analyze' : '/login'}
                                className="outline-button flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-base font-bold sm:w-auto"
                            >
                                <Search size={20} />
                                Analyze a role
                            </Link>
                        </div>
                    </div>

                    <div className="relative mx-auto mt-14 max-w-5xl">
                        <div className="absolute -left-6 top-8 hidden h-24 w-24 rounded-full bg-lime-300/20 blur-2xl md:block"></div>
                        <div className="absolute -right-8 bottom-10 hidden h-32 w-32 rounded-full bg-fuchsia-400/20 blur-2xl md:block"></div>

                        <div className="glass-panel relative overflow-hidden rounded-lg p-5 md:p-8">
                            <div className="scan-line"></div>
                            <div className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
                                <div className="rounded-lg border border-slate-700/70 bg-slate-950/70 p-5">
                                    <div className="mb-5 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-200">
                                                <FileText size={22} />
                                            </span>
                                            <div>
                                                <p className="font-bold text-white">Resume signal scan</p>
                                                <p className="text-sm text-slate-400">Frontend Engineer - Product UI</p>
                                            </div>
                                        </div>
                                        <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs font-bold text-cyan-200">
                                            Live
                                        </span>
                                    </div>

                                    <div className="space-y-3">
                                        {['React', 'API design', 'Accessibility', 'Testing', 'Performance'].map((skill, index) => (
                                            <div key={skill} className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
                                                <div className="mb-2 flex items-center justify-between text-sm">
                                                    <span className="font-semibold text-slate-200">{skill}</span>
                                                    <span className="text-cyan-200">{84 - index * 9}%</span>
                                                </div>
                                                <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                                                    <div
                                                        className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400"
                                                        style={{ width: `${84 - index * 9}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                                    {insights.map((item, index) => {
                                        const Icon = item.icon;
                                        return (
                                            <div
                                                key={item.label}
                                                className="animate-float rounded-lg border border-slate-700/70 bg-slate-950/60 p-5"
                                                style={{ animationDelay: `${index * 0.35}s` }}
                                            >
                                                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-fuchsia-400/15 text-fuchsia-200">
                                                    <Icon size={22} />
                                                </div>
                                                <p className="text-sm uppercase tracking-[0.18em] text-slate-400">{item.value}</p>
                                                <p className="mt-1 text-lg font-bold text-white">{item.label}</p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="relative border-t border-white/10 bg-slate-950/35 px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-10 max-w-2xl">
                            <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-200">How it works</p>
                            <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">From upload to interview-ready edits</h2>
                        </div>

                        <div className="grid gap-5 md:grid-cols-3">
                            {workflow.map((step, index) => {
                                const Icon = step.icon;
                                return (
                                    <div key={step.title} className="glass-panel rounded-lg p-6">
                                        <div className="mb-5 flex items-center justify-between">
                                            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
                                                <Icon size={24} />
                                            </span>
                                            <span className="text-4xl font-black text-white/10">0{index + 1}</span>
                                        </div>
                                        <h3 className="text-xl font-bold text-white">{step.title}</h3>
                                        <p className="mt-3 leading-7 text-slate-300">{step.text}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
