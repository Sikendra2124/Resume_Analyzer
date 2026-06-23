import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { resumeService } from '../services/resumeService';
import { analysisService } from '../services/analysisService';
import { getMediaUrl } from '../utils/media';
import toast from 'react-hot-toast';
import {
    ArrowRight,
    BarChart3,
    Calendar,
    FileText,
    History,
    Home,
    LogOut,
    Search,
    Sparkles,
    Upload,
    UserCircle,
} from 'lucide-react';

const tabs = [
    { id: 'upload', label: 'Quick start', icon: Sparkles },
    { id: 'resumes', label: 'My resumes', icon: FileText },
    { id: 'history', label: 'Analysis history', icon: History },
];

export default function Dashboard() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [resumes, setResumes] = useState([]);
    const [analyses, setAnalyses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('upload');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const resumesResponse = await resumeService.getUserResumes();
            setResumes(resumesResponse.resumes || []);

            const analysisResponse = await analysisService.getAnalysisHistory();
            setAnalyses(analysisResponse.analyses || []);
        } catch (error) {
            toast.error('Failed to fetch data');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const statCards = [
        {
            label: 'Total analyses',
            value: user?.analysisCount || analyses.length,
            icon: BarChart3,
            accent: 'from-cyan-300 to-blue-400',
        },
        {
            label: 'Resumes uploaded',
            value: resumes.length,
            icon: FileText,
            accent: 'from-fuchsia-300 to-pink-400',
        },
        {
            label: 'Recent reports',
            value: analyses.length,
            icon: History,
            accent: 'from-lime-300 to-emerald-400',
        },
    ];

    return (
        <div className="aurora-shell">
            <div className="grid-overlay"></div>

            <header className="relative z-10 border-b border-white/10 bg-slate-950/35">
                <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
                    <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-cyan-300/40 bg-cyan-300/10 text-cyan-200 shadow-lg shadow-cyan-500/20">
                            <Sparkles size={26} />
                        </div>
                        <div>
                            <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-200">Workspace</p>
                            <h1 className="text-3xl font-black text-white">Resume Analyzer</h1>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <Link to="/" className="outline-button flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold">
                            <Home size={18} />
                            Home
                        </Link>
                        <Link to="/profile" className="glass-panel flex items-center gap-3 rounded-lg px-4 py-2 transition hover:border-cyan-300/60">
                            {user?.avatarUrl ? (
                                <img
                                    src={getMediaUrl(user.avatarUrl)}
                                    alt={user?.name || 'Profile'}
                                    className="h-9 w-9 rounded-full object-cover ring-2 ring-fuchsia-300/40"
                                />
                            ) : (
                                <UserCircle className="text-fuchsia-200" size={28} />
                            )}
                            <div className="min-w-0">
                                <p className="truncate text-sm font-bold text-white">{user?.name || 'Profile'}</p>
                                <p className="truncate text-xs text-slate-400">{user?.email || 'Signed in'}</p>
                            </div>
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 rounded-lg border border-red-300/30 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-100 hover:bg-red-500/20"
                        >
                            <LogOut size={18} />
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <section className="mb-8 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
                    <div className="animate-slide-up">
                        <p className="text-sm font-bold uppercase tracking-[0.28em] text-lime-200">Job-ready insights</p>
                        <h2 className="mt-3 max-w-3xl text-4xl font-black leading-tight text-white sm:text-5xl">
                            Tune every resume for the role before you apply.
                        </h2>
                        <p className="mt-4 max-w-2xl leading-8 text-slate-300">
                            Upload resumes, compare them to job descriptions, and keep a history of every match score and ATS signal.
                        </p>
                    </div>

                    <div className="glass-panel relative overflow-hidden rounded-lg p-5">
                        <div className="scan-line"></div>
                        <div className="flex items-center gap-4">
                            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-300/20 to-fuchsia-300/20 text-cyan-100">
                                <Search size={32} />
                            </div>
                            <div>
                                <p className="font-bold text-white">Next best action</p>
                                <p className="mt-1 text-sm text-slate-300">
                                    {resumes.length ? 'Analyze your strongest resume against a target role.' : 'Upload your first resume to unlock AI scoring.'}
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={() => navigate(resumes.length ? '/analyze' : '/upload')}
                            className="neon-button mt-5 flex w-full items-center justify-center gap-2 rounded-lg py-3 font-bold"
                        >
                            {resumes.length ? 'Analyze a resume' : 'Upload resume'}
                            <ArrowRight size={20} />
                        </button>
                    </div>
                </section>

                <section className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                    {statCards.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div key={stat.label} className="glass-panel animate-slide-up rounded-lg p-6" style={{ animationDelay: `${index * 90}ms` }}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">{stat.label}</p>
                                        <p className="mt-3 text-4xl font-black text-white">{stat.value}</p>
                                    </div>
                                    <div className={`flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br ${stat.accent} text-slate-950 shadow-lg`}>
                                        <Icon size={28} />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </section>

                <section className="glass-panel rounded-lg">
                    <div className="flex flex-col gap-3 border-b border-white/10 p-4 sm:flex-row">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            const active = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-bold transition ${
                                        active
                                            ? 'bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-500/20'
                                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                                    }`}
                                >
                                    <Icon size={18} />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>

                    <div className="p-5 sm:p-6">
                        {activeTab === 'upload' && (
                            <div className="grid gap-5 lg:grid-cols-2">
                                <div className="rounded-lg border border-slate-700 bg-slate-950/60 p-6">
                                    <Upload className="mb-5 text-cyan-200" size={34} />
                                    <h3 className="text-2xl font-black text-white">Upload a resume</h3>
                                    <p className="mt-3 leading-7 text-slate-300">
                                        Add a PDF or DOCX resume and prepare it for job-specific scoring.
                                    </p>
                                    <button
                                        onClick={() => navigate('/upload')}
                                        className="neon-button mt-6 flex items-center gap-2 rounded-lg px-5 py-3 font-bold"
                                    >
                                        Upload resume
                                        <ArrowRight size={20} />
                                    </button>
                                </div>

                                <div className="rounded-lg border border-slate-700 bg-slate-950/60 p-6">
                                    <Search className="mb-5 text-fuchsia-200" size={34} />
                                    <h3 className="text-2xl font-black text-white">Analyze against a role</h3>
                                    <p className="mt-3 leading-7 text-slate-300">
                                        Paste a job description and get match score, ATS score, and edit ideas.
                                    </p>
                                    <button
                                        onClick={() => navigate('/analyze')}
                                        className="outline-button mt-6 flex items-center gap-2 rounded-lg px-5 py-3 font-bold"
                                    >
                                        Start analysis
                                        <ArrowRight size={20} />
                                    </button>
                                </div>
                            </div>
                        )}

                        {activeTab === 'resumes' && (
                            <div>
                                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                    <div>
                                        <h3 className="text-2xl font-black text-white">Your resumes</h3>
                                        <p className="text-slate-400">Choose a resume to compare with a job description.</p>
                                    </div>
                                    <button
                                        onClick={() => navigate('/upload')}
                                        className="outline-button flex items-center justify-center gap-2 rounded-lg px-4 py-2 font-semibold"
                                    >
                                        <Upload size={18} />
                                        Add resume
                                    </button>
                                </div>

                                {loading ? (
                                    <p className="text-slate-300">Loading resumes...</p>
                                ) : resumes.length > 0 ? (
                                    <div className="grid gap-4">
                                        {resumes.map((resume) => (
                                            <div
                                                key={resume._id}
                                                className="rounded-lg border border-slate-700 bg-slate-950/60 p-4 transition hover:border-cyan-300/60 hover:bg-slate-900/80"
                                            >
                                                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                                    <div className="flex min-w-0 items-center gap-3">
                                                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
                                                            <FileText size={24} />
                                                        </span>
                                                        <div className="min-w-0">
                                                            <p className="truncate font-bold text-white">{resume.fileName}</p>
                                                            <p className="mt-1 flex items-center gap-2 text-sm text-slate-400">
                                                                <Calendar size={15} />
                                                                Uploaded {new Date(resume.createdAt).toLocaleDateString()}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <button
                                                        onClick={() => navigate('/analyze', { state: { resumeId: resume._id } })}
                                                        className="neon-button flex items-center justify-center gap-2 rounded-lg px-4 py-2 font-bold"
                                                    >
                                                        Analyze
                                                        <ArrowRight size={18} />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="rounded-lg border border-dashed border-slate-600 bg-slate-950/50 p-8 text-center">
                                        <FileText className="mx-auto mb-4 text-slate-400" size={40} />
                                        <p className="font-bold text-white">No resumes uploaded yet</p>
                                        <p className="mt-2 text-slate-400">Upload your first resume to start analyzing roles.</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'history' && (
                            <div>
                                <h3 className="text-2xl font-black text-white">Analysis history</h3>
                                <p className="mb-5 text-slate-400">Open a previous report to revisit scores and suggestions.</p>

                                {loading ? (
                                    <p className="text-slate-300">Loading analyses...</p>
                                ) : analyses.length > 0 ? (
                                    <div className="grid gap-4">
                                        {analyses.map((analysis) => (
                                            <button
                                                key={analysis._id}
                                                className="w-full rounded-lg border border-slate-700 bg-slate-950/60 p-4 text-left transition hover:border-fuchsia-300/60 hover:bg-slate-900/80"
                                                onClick={() => navigate(`/analysis/${analysis._id}`)}
                                            >
                                                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                                    <div className="min-w-0">
                                                        <p className="font-bold text-white">{analysis.resumeId?.fileName || 'Resume analysis'}</p>
                                                        <p className="mt-2 max-h-12 overflow-hidden text-sm leading-6 text-slate-400">
                                                            {analysis.jobDescription.substring(0, 150)}...
                                                        </p>
                                                    </div>
                                                    <div className="grid min-w-[170px] grid-cols-2 gap-3 text-center">
                                                        <div className="rounded-lg bg-cyan-300/10 p-3">
                                                            <p className="text-2xl font-black text-cyan-200">{analysis.matchScore}%</p>
                                                            <p className="text-xs text-slate-400">Match</p>
                                                        </div>
                                                        <div className="rounded-lg bg-lime-300/10 p-3">
                                                            <p className="text-2xl font-black text-lime-200">{analysis.atsScore}%</p>
                                                            <p className="text-xs text-slate-400">ATS</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="rounded-lg border border-dashed border-slate-600 bg-slate-950/50 p-8 text-center">
                                        <History className="mx-auto mb-4 text-slate-400" size={40} />
                                        <p className="font-bold text-white">No analysis history yet</p>
                                        <p className="mt-2 text-slate-400">Analyze a resume and your reports will appear here.</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
}
