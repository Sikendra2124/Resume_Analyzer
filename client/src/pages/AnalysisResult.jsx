import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { analysisService } from '../services/analysisService';
import {
    AlertTriangle,
    ArrowLeft,
    BarChart3,
    Briefcase,
    Calendar,
    CheckCircle,
    FileText,
    Lightbulb,
    Search,
    ShieldCheck,
    Trash2,
} from 'lucide-react';

export default function AnalysisResult() {
    const navigate = useNavigate();
    const { analysisId } = useParams();
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAnalysis();
    }, [analysisId]);

    const fetchAnalysis = async () => {
        try {
            const response = await analysisService.getAnalysisById(analysisId);
            setAnalysis(response.analysis);
        } catch (error) {
            toast.error('Failed to fetch analysis');
            navigate('/dashboard');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this analysis?')) {
            try {
                await analysisService.deleteAnalysis(analysisId);
                toast.success('Analysis deleted successfully');
                navigate('/dashboard');
            } catch (error) {
                toast.error('Failed to delete analysis');
            }
        }
    };

    const getScoreAccent = (score) => {
        if (score >= 80) return '#84cc16';
        if (score >= 60) return '#facc15';
        return '#fb7185';
    };

    const ScoreCard = ({ title, score, icon: Icon, text }) => {
        const accent = getScoreAccent(score);
        return (
            <div className="glass-panel rounded-lg p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div
                        className="grid h-32 w-32 shrink-0 place-items-center rounded-full"
                        style={{
                            background: `conic-gradient(${accent} ${score * 3.6}deg, rgba(148, 163, 184, 0.18) 0deg)`,
                        }}
                    >
                        <div className="grid h-24 w-24 place-items-center rounded-full bg-slate-950">
                            <div className="text-center">
                                <p className="text-3xl font-black text-white">{score}%</p>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="mb-3 flex items-center gap-3">
                            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
                                <Icon size={22} />
                            </span>
                            <h2 className="text-2xl font-black text-white">{title}</h2>
                        </div>
                        <p className="leading-7 text-slate-300">{text}</p>
                    </div>
                </div>
            </div>
        );
    };

    const DetailSection = ({ title, icon: Icon, items, color, emptyText }) => (
        <div className="glass-panel rounded-lg p-6">
            <div className="mb-5 flex items-center gap-3">
                <span className={`flex h-11 w-11 items-center justify-center rounded-lg ${color.bg} ${color.text}`}>
                    <Icon size={22} />
                </span>
                <h3 className="text-xl font-black text-white">{title}</h3>
            </div>
            {items && items.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                    {items.map((item, idx) => (
                        <span key={idx} className={`rounded-full border px-3 py-2 text-sm font-semibold ${color.pill}`}>
                            {item}
                        </span>
                    ))}
                </div>
            ) : (
                <p className="text-slate-400">{emptyText}</p>
            )}
        </div>
    );

    if (loading) {
        return (
            <div className="aurora-shell flex items-center justify-center">
                <div className="grid-overlay"></div>
                <div className="relative z-10 text-center">
                    <div className="mx-auto mb-4 h-14 w-14 animate-spin rounded-full border-2 border-cyan-300 border-t-transparent"></div>
                    <p className="font-semibold text-slate-200">Loading analysis...</p>
                </div>
            </div>
        );
    }

    if (!analysis) {
        return (
            <div className="aurora-shell flex items-center justify-center">
                <div className="grid-overlay"></div>
                <p className="relative z-10 text-slate-300">Analysis not found</p>
            </div>
        );
    }

    return (
        <div className="aurora-shell px-4 py-8">
            <div className="grid-overlay"></div>

            <div className="relative z-10 mx-auto max-w-6xl">
                <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="outline-button flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold"
                    >
                        <ArrowLeft size={18} />
                        Dashboard
                    </button>
                    <button
                        onClick={handleDelete}
                        className="flex items-center justify-center gap-2 rounded-lg border border-red-300/30 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-100 hover:bg-red-500/20"
                    >
                        <Trash2 size={18} />
                        Delete report
                    </button>
                </div>

                <section className="mb-6 animate-slide-up">
                    <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-200">Analysis report</p>
                    <h1 className="mt-3 text-4xl font-black leading-tight text-white sm:text-5xl">
                        {analysis.resumeId?.fileName || 'Resume analysis'}
                    </h1>
                    <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-300">
                        <span className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950/60 px-3 py-2">
                            <Calendar size={16} />
                            {new Date(analysis.createdAt).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950/60 px-3 py-2">
                            <FileText size={16} />
                            AI resume match
                        </span>
                    </div>
                </section>

                <section className="mb-6 grid gap-5 lg:grid-cols-2">
                    <ScoreCard
                        title="Match score"
                        score={analysis.matchScore}
                        icon={BarChart3}
                        text="How strongly the resume content aligns with the pasted job description."
                    />
                    <ScoreCard
                        title="ATS score"
                        score={analysis.atsScore}
                        icon={ShieldCheck}
                        text="A screening-readiness score based on keywords, sections, contact details, and structure."
                    />
                </section>

                <section className="mb-6 grid gap-5 md:grid-cols-2">
                    <DetailSection
                        title="Missing skills"
                        icon={AlertTriangle}
                        items={analysis.missingSkills}
                        emptyText="No missing skills were highlighted."
                        color={{
                            bg: 'bg-red-400/10',
                            text: 'text-red-200',
                            pill: 'border-red-300/30 bg-red-400/10 text-red-100',
                        }}
                    />
                    <DetailSection
                        title="Keyword gaps"
                        icon={Search}
                        items={analysis.keywordGaps}
                        emptyText="No keyword gaps were highlighted."
                        color={{
                            bg: 'bg-yellow-300/10',
                            text: 'text-yellow-200',
                            pill: 'border-yellow-300/30 bg-yellow-300/10 text-yellow-100',
                        }}
                    />
                    <DetailSection
                        title="Format issues"
                        icon={FileText}
                        items={analysis.formatIssues}
                        emptyText="No formatting issues were highlighted."
                        color={{
                            bg: 'bg-fuchsia-300/10',
                            text: 'text-fuchsia-200',
                            pill: 'border-fuchsia-300/30 bg-fuchsia-300/10 text-fuchsia-100',
                        }}
                    />
                    <div className="glass-panel rounded-lg p-6">
                        <div className="mb-5 flex items-center gap-3">
                            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-lime-300/10 text-lime-200">
                                <Lightbulb size={22} />
                            </span>
                            <h3 className="text-xl font-black text-white">Suggestions</h3>
                        </div>
                        {analysis.suggestions && analysis.suggestions.length > 0 ? (
                            <ul className="space-y-4">
                                {analysis.suggestions.map((suggestion, idx) => (
                                    <li key={idx} className="flex gap-3">
                                        <CheckCircle className="mt-1 shrink-0 text-lime-200" size={20} />
                                        <span className="leading-7 text-slate-300">{suggestion}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-slate-400">No suggestions were returned for this analysis.</p>
                        )}
                    </div>
                </section>

                <section className="glass-panel rounded-lg p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
                            <Briefcase size={22} />
                        </span>
                        <h3 className="text-xl font-black text-white">Job description analyzed</h3>
                    </div>
                    <p className="max-h-96 overflow-auto whitespace-pre-wrap rounded-lg border border-slate-700 bg-slate-950/60 p-4 leading-7 text-slate-300">
                        {analysis.jobDescription}
                    </p>
                </section>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="outline-button flex-1 rounded-lg py-3 font-bold"
                    >
                        Back to dashboard
                    </button>
                    <button
                        onClick={() => navigate('/analyze')}
                        className="neon-button flex-1 rounded-lg py-3 font-bold"
                    >
                        Analyze another resume
                    </button>
                </div>
            </div>
        </div>
    );
}
