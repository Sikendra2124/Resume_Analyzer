import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authService } from '../services/authService';
import PasswordField from '../components/PasswordField';
import { ArrowLeft, KeyRound } from 'lucide-react';

export default function ChangePassword() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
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

        if (formData.newPassword !== formData.confirmPassword) {
            toast.error('New passwords do not match');
            return;
        }

        if (formData.newPassword.length < 6) {
            toast.error('New password must be at least 6 characters');
            return;
        }

        setLoading(true);

        try {
            await authService.changePassword(formData.currentPassword, formData.newPassword);
            toast.success('Password changed successfully');
            navigate('/profile');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Unable to change password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="aurora-shell flex items-center justify-center px-4 py-10">
            <div className="grid-overlay"></div>
            <div className="relative z-10 w-full max-w-xl">
                <Link to="/profile" className="outline-button mb-8 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold">
                    <ArrowLeft size={18} />
                    Profile
                </Link>

                <div className="glass-panel rounded-lg p-6 sm:p-8">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-fuchsia-300/10 text-fuchsia-200">
                        <KeyRound size={28} />
                    </div>
                    <p className="text-sm font-bold uppercase tracking-[0.28em] text-fuchsia-200">Security</p>
                    <h1 className="mt-3 text-3xl font-black text-white">Change password</h1>
                    <p className="mt-3 leading-7 text-slate-300">
                        Enter your current password, then choose a new one.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                        <PasswordField
                            label="Current password"
                            name="currentPassword"
                            value={formData.currentPassword}
                            onChange={handleChange}
                            placeholder="Current password"
                            autoComplete="current-password"
                            accent="text-fuchsia-200"
                        />
                        <PasswordField
                            label="New password"
                            name="newPassword"
                            value={formData.newPassword}
                            onChange={handleChange}
                            placeholder="New password"
                            autoComplete="new-password"
                            accent="text-fuchsia-200"
                        />
                        <PasswordField
                            label="Confirm new password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Repeat new password"
                            autoComplete="new-password"
                            accent="text-fuchsia-200"
                        />

                        <button
                            type="submit"
                            disabled={loading}
                            className="neon-button w-full rounded-lg py-3 font-bold disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {loading ? 'Changing...' : 'Change password'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
