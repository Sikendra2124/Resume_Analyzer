import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authService } from '../services/authService';
import { useAuth } from '../hooks/useAuth';
import PasswordField from '../components/PasswordField';
import { ArrowLeft, LogIn, Mail, ShieldCheck, Sparkles } from 'lucide-react';

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await authService.login(formData.email, formData.password);
            login(response.user, response.token);
            toast.success('Login successful!');
            navigate('/dashboard');
        } catch (error) {
            const message = error.response?.data?.message || 'Login failed';
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="aurora-shell flex items-center justify-center px-4 py-10">
            <div className="grid-overlay"></div>

            <div className="relative z-10 w-full max-w-5xl">
                <Link to="/" className="outline-button mb-8 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold">
                    <ArrowLeft size={18} />
                    Home
                </Link>

                <div className="grid overflow-hidden rounded-lg border border-white/10 bg-slate-950/50 shadow-2xl shadow-cyan-950/30 lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="relative hidden min-h-[560px] overflow-hidden bg-slate-950 p-10 lg:block">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.22),transparent_28rem),radial-gradient(circle_at_80%_70%,rgba(236,72,153,0.2),transparent_26rem)]"></div>
                        <div className="relative flex h-full flex-col justify-between">
                            <div>
                                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200 shadow-lg shadow-cyan-500/20">
                                    <Sparkles size={28} />
                                </div>
                                <h1 className="text-4xl font-black leading-tight text-white">Welcome back to your career command center.</h1>
                                <p className="mt-5 leading-8 text-slate-300">
                                    Continue refining resumes, comparing roles, and tracking the insights that move each application forward.
                                </p>
                            </div>

                            <div className="glass-panel rounded-lg p-5">
                                <div className="mb-4 flex items-center gap-3">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-lime-300/10 text-lime-200">
                                        <ShieldCheck size={22} />
                                    </span>
                                    <div>
                                        <p className="font-bold text-white">Secure workspace</p>
                                        <p className="text-sm text-slate-400">JWT protected resume analysis</p>
                                    </div>
                                </div>
                                <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                                    <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-lime-300 via-cyan-300 to-fuchsia-400 animate-soft-pulse"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-panel rounded-none border-0 p-6 sm:p-10">
                        <div className="mb-8">
                            <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-200">Sign in</p>
                            <h2 className="mt-3 text-3xl font-black text-white">Resume Analyzer</h2>
                            <p className="mt-2 text-slate-300">Access your resumes, scores, and AI suggestions.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-200">Email</label>
                                <div className="flex items-center rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-3 focus-within:border-cyan-300 focus-within:ring-2 focus-within:ring-cyan-300/20">
                                    <Mail size={20} className="text-cyan-200" />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="you@example.com"
                                        required
                                        className="ml-3 flex-1 bg-transparent text-white outline-none placeholder:text-slate-500"
                                    />
                                </div>
                            </div>

                            <PasswordField
                                label="Password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                autoComplete="current-password"
                            />

                            <div className="flex justify-end">
                                <Link to="/forgot-password" className="text-sm font-bold text-cyan-200 hover:text-white">
                                    Forgot password?
                                </Link>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="neon-button flex w-full items-center justify-center gap-2 rounded-lg py-3 font-bold disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <LogIn size={20} />
                                {loading ? 'Logging in...' : 'Login'}
                            </button>
                        </form>

                        <p className="mt-6 text-center text-slate-300">
                            Don't have an account?{' '}
                            <Link to="/register" className="font-bold text-cyan-200 hover:text-white">
                                Create one
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
