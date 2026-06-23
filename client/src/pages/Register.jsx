import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authService } from '../services/authService';
import { useAuth } from '../hooks/useAuth';
import PasswordField from '../components/PasswordField';
import { ArrowLeft, Mail, Sparkles, User, UserPlus, Wand2 } from 'lucide-react';

export default function Register() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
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

        if (formData.password !== formData.confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            toast.error('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        try {
            const response = await authService.register(
                formData.name,
                formData.email,
                formData.password
            );
            login(response.user, response.token);
            toast.success('Registration successful!');
            navigate('/dashboard');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Registration failed');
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

                <div className="grid overflow-hidden rounded-lg border border-white/10 bg-slate-950/50 shadow-2xl shadow-fuchsia-950/30 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="glass-panel rounded-none border-0 p-6 sm:p-10">
                        <div className="mb-8">
                            <p className="text-sm font-bold uppercase tracking-[0.28em] text-fuchsia-200">Create account</p>
                            <h2 className="mt-3 text-3xl font-black text-white">Build your resume lab</h2>
                            <p className="mt-2 text-slate-300">Save resumes, compare jobs, and keep each analysis in one place.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-200">Full name</label>
                                <div className="flex items-center rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-3 focus-within:border-fuchsia-300 focus-within:ring-2 focus-within:ring-fuchsia-300/20">
                                    <User size={20} className="text-fuchsia-200" />
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Your name"
                                        required
                                        className="ml-3 flex-1 bg-transparent text-white outline-none placeholder:text-slate-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-200">Email</label>
                                <div className="flex items-center rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-3 focus-within:border-fuchsia-300 focus-within:ring-2 focus-within:ring-fuchsia-300/20">
                                    <Mail size={20} className="text-fuchsia-200" />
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

                            <div className="grid gap-4 sm:grid-cols-2">
                                <PasswordField
                                    label="Password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Min 6 chars"
                                    autoComplete="new-password"
                                    accent="text-fuchsia-200"
                                />

                                <PasswordField
                                    label="Confirm"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Repeat"
                                    autoComplete="new-password"
                                    accent="text-fuchsia-200"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="neon-button flex w-full items-center justify-center gap-2 rounded-lg py-3 font-bold disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <UserPlus size={20} />
                                {loading ? 'Creating account...' : 'Create account'}
                            </button>
                        </form>

                        <p className="mt-6 text-center text-slate-300">
                            Already have an account?{' '}
                            <Link to="/login" className="font-bold text-cyan-200 hover:text-white">
                                Login
                            </Link>
                        </p>
                    </div>

                    <div className="relative hidden min-h-[620px] overflow-hidden bg-slate-950 p-10 lg:block">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(236,72,153,0.22),transparent_26rem),radial-gradient(circle_at_80%_80%,rgba(34,211,238,0.2),transparent_28rem)]"></div>
                        <div className="relative flex h-full flex-col justify-between">
                            <div>
                                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-lg bg-fuchsia-300/10 text-fuchsia-200 shadow-lg shadow-fuchsia-500/20">
                                    <Sparkles size={28} />
                                </div>
                                <h1 className="text-4xl font-black leading-tight text-white">Make every application more intentional.</h1>
                                <p className="mt-5 leading-8 text-slate-300">
                                    Store your resume versions and get job-specific feedback before you send them out.
                                </p>
                            </div>

                            <div className="glass-panel rounded-lg p-5">
                                <div className="mb-4 flex items-center gap-3">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
                                        <Wand2 size={22} />
                                    </span>
                                    <div>
                                        <p className="font-bold text-white">AI improvement loop</p>
                                        <p className="text-sm text-slate-400">Analyze, edit, upload, repeat</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-3 gap-2">
                                    {['Match', 'ATS', 'Skills'].map((item) => (
                                        <div key={item} className="rounded-lg border border-slate-700 bg-slate-900/70 p-3 text-center text-sm font-bold text-slate-200">
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
