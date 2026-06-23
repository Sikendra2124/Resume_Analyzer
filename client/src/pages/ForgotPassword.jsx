import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authService } from '../services/authService';
import { ArrowLeft, Mail, Send, UserPlus } from 'lucide-react';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [resetUrl, setResetUrl] = useState('');
    const [notRegistered, setNotRegistered] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResetUrl('');
        setNotRegistered(false);

        try {
            const response = await authService.forgotPassword(email);
            setResetUrl(response.resetUrl);
            toast.success('Reset link generated');
        } catch (error) {
            const code = error.response?.data?.code;
            setNotRegistered(code === 'EMAIL_NOT_REGISTERED');
            toast.error(error.response?.data?.message || 'Unable to generate reset link');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="aurora-shell flex items-center justify-center px-4 py-10">
            <div className="grid-overlay"></div>
            <div className="relative z-10 w-full max-w-xl">
                <Link to="/login" className="outline-button mb-8 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold">
                    <ArrowLeft size={18} />
                    Login
                </Link>

                <div className="glass-panel rounded-lg p-6 sm:p-8">
                    <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-200">Password reset</p>
                    <h1 className="mt-3 text-3xl font-black text-white">Recover your account</h1>
                    <p className="mt-3 leading-7 text-slate-300">
                        Enter your registered email and we will create a password reset link.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-200">Email</label>
                            <div className="flex items-center rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-3 focus-within:border-cyan-300 focus-within:ring-2 focus-within:ring-cyan-300/20">
                                <Mail size={20} className="text-cyan-200" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    required
                                    className="ml-3 flex-1 bg-transparent text-white outline-none placeholder:text-slate-500"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="neon-button flex w-full items-center justify-center gap-2 rounded-lg py-3 font-bold disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <Send size={20} />
                            {loading ? 'Generating link...' : 'Send reset link'}
                        </button>
                    </form>

                    {notRegistered && (
                        <div className="mt-6 rounded-lg border border-fuchsia-300/30 bg-fuchsia-300/10 p-4">
                            <p className="text-sm leading-6 text-slate-200">
                                This email is not registered yet. Please create an account first.
                            </p>
                            <Link to="/register" className="mt-3 inline-flex items-center gap-2 font-bold text-fuchsia-100 hover:text-white">
                                <UserPlus size={18} />
                                Register first
                            </Link>
                        </div>
                    )}

                    {resetUrl && (
                        <div className="mt-6 rounded-lg border border-lime-300/30 bg-lime-300/10 p-4">
                            <p className="font-bold text-lime-100">Development reset link</p>
                            <p className="mt-2 text-sm leading-6 text-slate-300">
                                Email delivery is not configured in this project, so use this generated link locally:
                            </p>
                            <a href={resetUrl} className="mt-3 block break-all text-sm font-bold text-cyan-200 hover:text-white">
                                {resetUrl}
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
