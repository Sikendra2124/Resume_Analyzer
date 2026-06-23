import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authService } from '../services/authService';
import { useAuth } from '../hooks/useAuth';
import PasswordField from '../components/PasswordField';
import { ArrowLeft, KeyRound } from 'lucide-react';

export default function ResetPassword() {
    const navigate = useNavigate();
    const { token } = useParams();
    const { login } = useAuth();
    const [formData, setFormData] = useState({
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
            const response = await authService.resetPassword(token, formData.password);
            login(response.user, response.token);
            toast.success('Password reset successfully');
            navigate('/dashboard');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Password reset failed');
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
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
                        <KeyRound size={28} />
                    </div>
                    <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-200">New password</p>
                    <h1 className="mt-3 text-3xl font-black text-white">Reset your password</h1>
                    <p className="mt-3 leading-7 text-slate-300">Choose a new password for your Resume Analyzer account.</p>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                        <PasswordField
                            label="New password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter new password"
                            autoComplete="new-password"
                        />
                        <PasswordField
                            label="Confirm new password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Repeat new password"
                            autoComplete="new-password"
                        />

                        <button
                            type="submit"
                            disabled={loading}
                            className="neon-button w-full rounded-lg py-3 font-bold disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {loading ? 'Resetting...' : 'Reset password'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
