import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { analysisService } from '../services/analysisService';
import { resumeService } from '../services/resumeService';
import { ArrowLeft, BarChart3, Briefcase, CheckCircle, FileText, Search, Send, Sparkles } from 'lucide-react';

export default function AnalyzeResume() {
    const navigate = useNavigate();
    const location = useLocation();
    const resumeId = location.state?.resumeId;

    const [resumes, setResumes] = useState([]);
    const [selectedResumeId, setSelectedResumeId] = useState(resumeId || '');
    const [jobDescription, setJobDescription] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchResumes();
    }, []);

    const fetchResumes = async () => {
        try {
            const response = await resumeService.getUserResumes();
            setResumes(response.resumes || []);
            if (resumeId) {
                setSelectedResumeId(resumeId);
            }
        } catch (error) {
            toast.error('Failed to fetch resumes');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedResumeId) {
            toast.error('Please select a resume');
            return;
        }

        if (jobDescription.length < 50) {
            toast.error('Job description must be at least 50 characters');
            return;
        }

        setLoading(true);

        try {
            const response = await analysisService.analyzeResume(selectedResumeId, jobDescription);
            toast.success('Analysis completed!');
            navigate(`/analysis/${response.analysis._id}`);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Analysis failed');
        } finally {
            setLoading(false);
        }
    };

    const remainingCharacters = Math.max(0, 50 - jobDescription.length);

    return (
        <div className="aurora-shell px-4 py-8">
            <div className="grid-overlay"></div>

            <div className="relative z-10 mx-auto max-w-6xl">
                <button
                    onClick={() => navigate('/dashboard')}
                    className="outline-button mb-8 flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold"
                >
                    <ArrowLeft size={18} />
                    Dashboard
                </button>

                <div className="mb-8 max-w-3xl animate-slide-up">
                    <p className="text-sm font-bold uppercase tracking-[0.28em] text-fuchsia-200">AI comparison</p>
                    <h1 className="mt-3 text-4xl font-black leading-tight text-white sm:text-5xl">Match your resume to a real job post.</h1>
                    <p className="mt-5 leading-8 text-slate-300">
                        Choose a resume, paste the job description, and get a focused report with match score, ATS score, missing skills, and keyword gaps.
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                    <section className="glass-panel relative overflow-hidden rounded-lg p-6 sm:p-8">
                        <div className="scan-line"></div>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-200">
                                    <FileText size={18} className="text-cyan-200" />
                                    Select resume
                                </label>
                                <select
                                    value={selectedResumeId}
                                    onChange={(e) => setSelectedResumeId(e.target.value)}
                                    className="w-full rounded-lg border border-slate-700 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20"
                                >
                                    <option value="">Choose a resume...</option>
                                    {resumes.map((resume) => (
                                        <option key={resume._id} value={resume._id}>
                                            {resume.fileName}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-200">
                                    <Briefcase size={18} className="text-fuchsia-200" />
                                    Job description
                                </label>
                                <textarea
                                    value={jobDescription}
                                    onChange={(e) => setJobDescription(e.target.value)}
                                    placeholder="Paste the job description here..."
                                    rows="12"
                                    className="w-full resize-none rounded-lg border border-slate-700 bg-slate-950/80 px-4 py-3 leading-7 text-white outline-none placeholder:text-slate-500 focus:border-fuchsia-300 focus:ring-2 focus:ring-fuchsia-300/20"
                                />
                                <div className="mt-2 flex flex-col gap-2 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
                                    <span>{jobDescription.length} characters</span>
                                    <span>{remainingCharacters > 0 ? `${remainingCharacters} more needed` : 'Ready to analyze'}</span>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3 sm:flex-row">
                                <button
                                    type="button"
                                    onClick={() => navigate('/dashboard')}
                                    className="outline-button flex-1 rounded-lg py-3 font-bold"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading || !selectedResumeId || jobDescription.length < 50}
                                    className="neon-button flex flex-1 items-center justify-center gap-2 rounded-lg py-3 font-bold disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <Send size={20} />
                                    {loading ? 'Analyzing...' : 'Analyze now'}
                                </button>
                            </div>
                        </form>
                    </section>

                    <aside className="space-y-5">
                        <div className="glass-panel rounded-lg p-6">
                            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
                                <Sparkles size={28} />
                            </div>
                            <h2 className="text-2xl font-black text-white">What you will get</h2>
                            <div className="mt-5 space-y-4">
                                {[
                                    ['Match score', 'How closely your resume fits the target role.'],
                                    ['ATS score', 'Rule-based checks for common screening signals.'],
                                    ['Keyword gaps', 'Important terms missing from your resume.'],
                                    ['Suggestions', 'Practical changes to strengthen the application.'],
                                ].map(([title, text]) => (
                                    <div key={title} className="flex gap-3">
                                        <CheckCircle className="mt-1 shrink-0 text-lime-200" size={20} />
                                        <div>
                                            <p className="font-bold text-white">{title}</p>
                                            <p className="text-sm leading-6 text-slate-400">{text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="glass-panel rounded-lg p-6">
                            <div className="flex items-center gap-4">
                                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-fuchsia-300/10 text-fuchsia-200">
                                    <Search size={24} />
                                </span>
                                <div>
                                    <p className="font-bold text-white">Analysis engine</p>
                                    <p className="text-sm text-slate-400">Gemini AI plus ATS rules</p>
                                </div>
                            </div>
                            <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-800">
                                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400 animate-soft-pulse"></div>
                            </div>
                        </div>

                        <div className="rounded-lg border border-lime-300/25 bg-lime-300/10 p-5">
                            <BarChart3 className="mb-3 text-lime-200" size={26} />
                            <p className="text-sm leading-6 text-slate-300">
                                Paste the full job description when possible. Short snippets can miss important requirements.
                            </p>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
