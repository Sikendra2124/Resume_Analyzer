import { useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';

export default function PasswordField({
    label,
    name,
    value,
    onChange,
    placeholder,
    autoComplete,
    accent = 'text-cyan-200',
}) {
    const [visible, setVisible] = useState(false);

    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-200">{label}</label>
            <div className="flex items-center rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-3 focus-within:border-cyan-300 focus-within:ring-2 focus-within:ring-cyan-300/20">
                <Lock size={20} className={accent} />
                <input
                    type={visible ? 'text' : 'password'}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    required
                    className="ml-3 min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-slate-500"
                />
                <button
                    type="button"
                    onClick={() => setVisible((current) => !current)}
                    className="ml-2 rounded-md p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
                    aria-label={visible ? 'Hide password' : 'Show password'}
                >
                    {visible ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
            </div>
        </div>
    );
}
