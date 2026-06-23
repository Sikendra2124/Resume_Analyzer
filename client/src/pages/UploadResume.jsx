import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { resumeService } from '../services/resumeService';
import { ArrowLeft, CheckCircle, FileText, ShieldCheck, Sparkles, Upload } from 'lucide-react';

export default function UploadResume() {
    const navigate = useNavigate();
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [preview, setPreview] = useState(null);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files?.[0];
        if (!selectedFile) return;

        const fileType = selectedFile.name.split('.').pop().toLowerCase();
        if (!['pdf', 'docx'].includes(fileType)) {
            toast.error('Only PDF and DOCX files are allowed');
            return;
        }

        if (selectedFile.size > 5 * 1024 * 1024) {
            toast.error('File size must be less than 5MB');
            return;
        }

        setFile(selectedFile);
        setPreview(selectedFile.name);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!file) {
            toast.error('Please select a file');
            return;
        }

        setLoading(true);

        try {
            await resumeService.uploadResume(file);
            toast.success('Resume uploaded successfully!');
            navigate('/dashboard');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Upload failed');
        } finally {
            setLoading(false);
        }
    };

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

                <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                    <section className="animate-slide-up">
                        <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-200">Resume intake</p>
                        <h1 className="mt-3 text-4xl font-black leading-tight text-white sm:text-5xl">Upload the resume you want to improve.</h1>
                        <p className="mt-5 leading-8 text-slate-300">
                            The app extracts your resume text, stores it securely, and prepares it for AI matching against job descriptions.
                        </p>

                        <div className="mt-8 grid gap-4">
                            {[
                                ['PDF or DOCX only', 'We support the formats most recruiters and ATS tools expect.'],
                                ['5MB maximum', 'Keeps uploads fast and text extraction reliable.'],
                                ['Clear sections help', 'Experience, education, and skills labels improve scoring.'],
                            ].map(([title, text]) => (
                                <div key={title} className="glass-panel rounded-lg p-4">
                                    <div className="flex gap-3">
                                        <CheckCircle className="mt-1 shrink-0 text-lime-200" size={20} />
                                        <div>
                                            <p className="font-bold text-white">{title}</p>
                                            <p className="mt-1 text-sm leading-6 text-slate-400">{text}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="glass-panel relative overflow-hidden rounded-lg p-6 sm:p-8">
                        <div className="scan-line"></div>
                        <div className="mb-8 flex items-center gap-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
                                <Sparkles size={28} />
                            </div>
                            <div>
                                <h2 className="text-2xl font-black text-white">Resume upload</h2>
                                <p className="text-slate-400">Select a file to begin the analysis workflow.</p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <button
                                type="button"
                                className="group relative w-full rounded-lg border-2 border-dashed border-cyan-300/35 bg-slate-950/60 p-10 text-center transition hover:border-cyan-200 hover:bg-cyan-300/5"
                                onClick={() => document.getElementById('file-input')?.click()}
                            >
                                <input
                                    id="file-input"
                                    type="file"
                                    onChange={handleFileChange}
                                    accept=".pdf,.docx"
                                    className="hidden"
                                />
                                <span className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-300/20 to-fuchsia-300/20 text-cyan-100 shadow-lg shadow-cyan-500/10 transition group-hover:scale-105">
                                    <Upload size={40} />
                                </span>
                                <span className="block text-xl font-black text-white">Click to upload your resume</span>
                                <span className="mt-2 block text-sm text-slate-400">PDF or DOCX, up to 5MB</span>
                            </button>

                            {preview && (
                                <div className="rounded-lg border border-lime-300/30 bg-lime-300/10 p-4">
                                    <div className="flex items-center gap-3">
                                        <FileText className="text-lime-200" size={24} />
                                        <div className="min-w-0">
                                            <p className="text-sm text-lime-100/80">Selected file</p>
                                            <p className="truncate font-bold text-white">{preview}</p>
                                        </div>
                                    </div>
                                </div>
                            )}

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
                                    disabled={loading || !file}
                                    className="neon-button flex-1 rounded-lg py-3 font-bold disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {loading ? 'Uploading...' : 'Upload resume'}
                                </button>
                            </div>
                        </form>

                        <div className="mt-8 rounded-lg border border-fuchsia-300/25 bg-fuchsia-300/10 p-4">
                            <div className="flex gap-3">
                                <ShieldCheck className="mt-1 shrink-0 text-fuchsia-200" size={21} />
                                <p className="text-sm leading-6 text-slate-300">
                                    For best results, use a resume with selectable text instead of a scanned image.
                                </p>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
