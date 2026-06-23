import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authService } from '../services/authService';
import { useAuth } from '../hooks/useAuth';
import { getMediaUrl } from '../utils/media';
import {
    ArrowLeft,
    Camera,
    Github,
    Globe,
    Linkedin,
    Lock,
    Mail,
    MapPin,
    Phone,
    Save,
    UserCircle,
} from 'lucide-react';

export default function Profile() {
    const navigate = useNavigate();
    const { user, updateUser } = useAuth();
    const [avatarFile, setAvatarFile] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState('');
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        location: '',
        title: '',
        bio: '',
        website: '',
        linkedin: '',
        github: '',
    });

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                phone: user.phone || '',
                location: user.location || '',
                title: user.title || '',
                bio: user.bio || '',
                website: user.website || '',
                linkedin: user.linkedin || '',
                github: user.github || '',
            });
            setAvatarPreview(getMediaUrl(user.avatarUrl));
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleAvatarChange = (e) => {
        const selectedFile = e.target.files?.[0];
        if (!selectedFile) return;

        if (!['image/jpeg', 'image/png', 'image/webp'].includes(selectedFile.type)) {
            toast.error('Profile picture must be JPG, PNG, or WEBP');
            return;
        }

        if (selectedFile.size > 2 * 1024 * 1024) {
            toast.error('Profile picture must be less than 2MB');
            return;
        }

        setAvatarFile(selectedFile);
        setAvatarPreview(URL.createObjectURL(selectedFile));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await authService.updateProfile(formData, avatarFile);
            updateUser(response.user);
            setAvatarFile(null);
            setAvatarPreview(getMediaUrl(response.user.avatarUrl));
            toast.success('Profile updated successfully');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Unable to update profile');
        } finally {
            setLoading(false);
        }
    };

    const Field = ({ label, name, icon: Icon, placeholder, type = 'text' }) => (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-200">{label}</label>
            <div className="flex items-center rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-3 focus-within:border-cyan-300 focus-within:ring-2 focus-within:ring-cyan-300/20">
                <Icon size={20} className="text-cyan-200" />
                <input
                    type={type}
                    name={name}
                    value={formData[name]}
                    onChange={handleChange}
                    placeholder={placeholder}
                    className="ml-3 min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-slate-500"
                />
            </div>
        </div>
    );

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
                    <Link
                        to="/change-password"
                        className="outline-button flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold"
                    >
                        <Lock size={18} />
                        Change password
                    </Link>
                </div>

                <div className="mb-8 animate-slide-up">
                    <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-200">Profile</p>
                    <h1 className="mt-3 text-4xl font-black text-white sm:text-5xl">Your career identity</h1>
                    <p className="mt-4 max-w-2xl leading-8 text-slate-300">
                        Add a profile picture and professional details that make the workspace feel like yours.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
                    <section className="glass-panel rounded-lg p-6">
                        <div className="text-center">
                            <div className="relative mx-auto mb-5 h-36 w-36">
                                {avatarPreview ? (
                                    <img
                                        src={avatarPreview}
                                        alt={user?.name || 'Profile'}
                                        className="h-36 w-36 rounded-full border-2 border-cyan-300/40 object-cover shadow-lg shadow-cyan-500/20"
                                    />
                                ) : (
                                    <div className="flex h-36 w-36 items-center justify-center rounded-full border-2 border-cyan-300/40 bg-cyan-300/10 text-cyan-100 shadow-lg shadow-cyan-500/20">
                                        <UserCircle size={84} />
                                    </div>
                                )}
                                <button
                                    type="button"
                                    onClick={() => document.getElementById('avatar-input')?.click()}
                                    className="absolute bottom-1 right-1 flex h-11 w-11 items-center justify-center rounded-full bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-500/30 transition hover:scale-105"
                                    aria-label="Upload profile picture"
                                >
                                    <Camera size={21} />
                                </button>
                                <input
                                    id="avatar-input"
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={handleAvatarChange}
                                    className="hidden"
                                />
                            </div>

                            <h2 className="text-2xl font-black text-white">{formData.name || 'Your profile'}</h2>
                            <p className="mt-1 text-slate-400">{user?.email}</p>
                            <p className="mt-4 rounded-lg border border-slate-700 bg-slate-950/60 p-3 text-sm leading-6 text-slate-300">
                                JPG, PNG, or WEBP. Maximum 2MB.
                            </p>
                        </div>
                    </section>

                    <section className="glass-panel rounded-lg p-6">
                        <div className="grid gap-5 sm:grid-cols-2">
                            <Field label="Full name" name="name" icon={UserCircle} placeholder="Your name" />
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-200">Email</label>
                                <div className="flex items-center rounded-lg border border-slate-700 bg-slate-950/40 px-3 py-3 text-slate-400">
                                    <Mail size={20} className="text-slate-500" />
                                    <span className="ml-3 min-w-0 flex-1 truncate">{user?.email}</span>
                                </div>
                            </div>
                            <Field label="Professional title" name="title" icon={UserCircle} placeholder="Frontend Developer" />
                            <Field label="Phone" name="phone" icon={Phone} placeholder="+91 98765 43210" />
                            <Field label="Location" name="location" icon={MapPin} placeholder="Hyderabad, India" />
                            <Field label="Website" name="website" icon={Globe} placeholder="https://yourportfolio.com" />
                            <Field label="LinkedIn" name="linkedin" icon={Linkedin} placeholder="https://linkedin.com/in/you" />
                            <Field label="GitHub" name="github" icon={Github} placeholder="https://github.com/you" />
                        </div>

                        <div className="mt-5">
                            <label className="mb-2 block text-sm font-semibold text-slate-200">Bio</label>
                            <textarea
                                name="bio"
                                value={formData.bio}
                                onChange={handleChange}
                                placeholder="A short professional summary..."
                                maxLength="300"
                                rows="5"
                                className="w-full resize-none rounded-lg border border-slate-700 bg-slate-950/70 px-4 py-3 leading-7 text-white outline-none placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20"
                            />
                            <p className="mt-2 text-sm text-slate-400">{formData.bio.length}/300 characters</p>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="neon-button mt-6 flex w-full items-center justify-center gap-2 rounded-lg py-3 font-bold disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <Save size={20} />
                            {loading ? 'Saving profile...' : 'Save profile'}
                        </button>
                    </section>
                </form>
            </div>
        </div>
    );
}
