'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, Github, Sun, Moon } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [isDark, setIsDark] = useState(true)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setTimeout(() => setIsLoading(false), 1500)
    }

    // ── Theme tokens ──────────────────────────────────────────────────────────
    const t = isDark ? {
        // Dark
        pageBg: 'bg-[#1a1a2e]',
        rightBg: 'bg-[#111116]',
        cardBg: 'bg-white/[0.03]',
        cardBorder: 'border-white/[0.07]',
        title: 'text-white',
        subtitle: 'text-white/40',
        label: 'text-white/50',
        inputBg: 'bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/20',
        inputFocus: 'focus:border-violet-500/60 focus:bg-white/[0.06] focus:ring-1 focus:ring-violet-500/30',
        eyeBtn: 'text-white/30 hover:text-white/60',
        checkLabel: 'text-white/40',
        dividerLine: 'bg-white/[0.06]',
        dividerText: 'text-white/25',
        socialBg: 'border-white/[0.07] bg-white/[0.03] text-white/50 hover:text-white hover:bg-white/[0.07] hover:border-white/10',
        registerText: 'text-white/30',
        footerText: 'text-white/20',
        toggleBg: 'bg-white/[0.06] hover:bg-white/10 text-white/50 hover:text-white',
    } : {
        // Light
        pageBg: 'bg-slate-100',
        rightBg: 'bg-white',
        cardBg: 'bg-white',
        cardBorder: 'border-slate-200',
        title: 'text-slate-900',
        subtitle: 'text-slate-500',
        label: 'text-slate-500',
        inputBg: 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400',
        inputFocus: 'focus:border-violet-500 focus:bg-white focus:ring-1 focus:ring-violet-500/30',
        eyeBtn: 'text-slate-400 hover:text-slate-600',
        checkLabel: 'text-slate-500',
        dividerLine: 'bg-slate-200',
        dividerText: 'text-slate-400',
        socialBg: 'border-slate-200 bg-slate-50 text-slate-500 hover:text-slate-800 hover:bg-slate-100 hover:border-slate-300',
        registerText: 'text-slate-500',
        footerText: 'text-slate-400',
        toggleBg: 'bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-700',
    }

    return (
        <div className={cn('flex h-screen w-full overflow-hidden', t.pageBg)}>

            {/* ── LEFT: Purple showcase panel ─────────────────────────────── */}
            <div className="relative hidden lg:flex lg:w-[55%] flex-col overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#7c3aed] via-[#6c35de] to-[#4f27a8]" />
                    <div className="absolute top-[-20%] left-[-10%] h-[600px] w-[600px] rounded-full bg-[#9b59f5]/30 blur-[120px]" />
                    <div className="absolute bottom-[-10%] right-[-10%] h-[400px] w-[400px] rounded-full bg-[#4f27a8]/50 blur-[100px]" />
                    <div
                        className="absolute inset-0 opacity-[0.04]"
                        style={{
                            backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
                            backgroundSize: '40px 40px',
                        }}
                    />
                </div>

                <div className="relative z-10 flex flex-col h-full p-10">
                    <div>
                        <span className="text-2xl font-black tracking-tight text-white">
                            base<span className="text-violet-300">.</span>
                            <span className="font-light text-violet-200">admin</span>
                        </span>
                        <p className="mt-1 text-xs text-violet-300/70 tracking-widest uppercase">Real-Time Clarity, Real-Time Reality™</p>
                    </div>

                    <div className="flex-1 flex items-center justify-center mt-8">
                        <div className="w-full max-w-lg">
                            <div className="rounded-xl overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.5)] border border-white/10">
                                <div className="flex items-center gap-1.5 bg-[#1e1433] px-4 py-3 border-b border-white/5">
                                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                                    <div className="ml-4 h-4 w-32 rounded bg-white/5" />
                                </div>
                                <div className="bg-[#13101f] p-4 space-y-3">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-500 to-pink-500" />
                                        <div className="space-y-1.5">
                                            <div className="h-2.5 w-28 rounded bg-white/20" />
                                            <div className="h-2 w-20 rounded bg-white/10" />
                                        </div>
                                        <div className="ml-auto flex items-center gap-1.5 rounded-lg bg-[#22183a] px-3 py-1.5 border border-white/5">
                                            <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                            <div className="h-2 w-16 rounded bg-white/20" />
                                        </div>
                                    </div>
                                    <div className="flex gap-4 border-b border-white/5 pb-2">
                                        {['Worked', 'Assigned', 'Unassigned'].map((t, i) => (
                                            <div key={t} className="flex items-center gap-1.5">
                                                <div className={cn('h-2 rounded', i === 0 ? 'w-12 bg-violet-400' : 'w-14 bg-white/10')} />
                                                <div className={cn('h-3.5 w-3.5 rounded text-[8px] flex items-center justify-center font-bold',
                                                    i === 0 ? 'bg-violet-500 text-white' : 'bg-white/10 text-white/30')}>
                                                    {[4, 8, 2][i]}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    {[
                                        { color: 'bg-emerald-500', label: 'bg-blue-500', status: 'In Progress', statusColor: 'text-blue-400 border-blue-500/30 bg-blue-500/10' },
                                        { color: 'bg-cyan-500', label: 'bg-violet-500', status: 'Completed', statusColor: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' },
                                        { color: 'bg-amber-500', label: 'bg-pink-500', status: 'In Review', statusColor: 'text-amber-400 border-amber-500/30 bg-amber-500/10' },
                                    ].map((row, i) => (
                                        <div key={i} className="flex items-center gap-3 rounded-lg bg-white/[0.03] border border-white/5 p-2.5">
                                            <div className="flex-1 space-y-1.5">
                                                <div className="h-2 w-36 rounded bg-white/15" />
                                                <div className="h-1.5 w-24 rounded bg-white/8" />
                                                <div className="flex gap-1 mt-1">
                                                    <div className={cn('h-3.5 w-7 rounded-sm opacity-80', row.color)} />
                                                    <div className={cn('h-3.5 w-12 rounded-sm opacity-60', row.label)} />
                                                </div>
                                            </div>
                                            <div className="text-right space-y-1">
                                                <div className="h-1.5 w-14 rounded bg-white/10" />
                                                <div className={cn('h-5 px-2 rounded border text-[9px] font-medium flex items-center', row.statusColor)}>
                                                    {row.status}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6">
                        <h2 className="text-2xl font-bold text-white leading-snug">
                            Project<br />
                            <span className="text-violet-200">Management Platform</span>
                        </h2>
                        <p className="mt-2 text-sm text-violet-300/60 leading-relaxed max-w-sm">
                            Platform to empower your teams, streamline workflows, and deliver projects on time with real-time clarity and collaboration.
                        </p>
                    </div>
                </div>
            </div>

            {/* ── RIGHT: Login form ────────────────────────────────────────── */}
            <div className={cn('flex flex-1 flex-col items-center justify-between px-6 py-8 transition-colors duration-300', t.rightBg)}>

                {/* Theme toggle */}
                <div className="w-full flex justify-end">
                    <button
                        onClick={() => setIsDark(!isDark)}
                        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                        className={cn(
                            'flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium',
                            'transition-all duration-200',
                            t.toggleBg,
                        )}
                    >
                        {isDark
                            ? <><Sun className="h-3.5 w-3.5" /> Light</>
                            : <><Moon className="h-3.5 w-3.5" /> Dark</>
                        }
                    </button>
                </div>

                {/* Form card */}
                <div className="w-full max-w-sm">
                    <div className="mb-8 text-center">
                        <h1 className={cn('text-2xl font-bold', t.title)}>Log In to base.admin</h1>
                        <p className={cn('mt-1.5 text-sm', t.subtitle)}>Enter your credentials to access your workspace</p>
                    </div>

                    <div className={cn('rounded-2xl border p-6 shadow-[0_8px_40px_rgba(0,0,0,0.12)] transition-colors duration-300', t.cardBg, t.cardBorder)}>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Username */}
                            <div>
                                <label className={cn('mb-1.5 block text-xs font-medium uppercase tracking-wider', t.label)}>
                                    Username
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter your username"
                                    autoComplete="username"
                                    required
                                    className={cn(
                                        'w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition-all',
                                        t.inputBg, t.inputFocus,
                                    )}
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <div className="mb-1.5 flex items-center justify-between">
                                    <label className={cn('text-xs font-medium uppercase tracking-wider', t.label)}>
                                        Password
                                    </label>
                                    <Link href="/forgot-password" className="text-xs text-violet-500 hover:text-violet-400 transition-colors">
                                        Forgot password?
                                    </Link>
                                </div>
                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        required
                                        className={cn(
                                            'w-full rounded-lg border px-3.5 py-2.5 pr-10 text-sm outline-none transition-all',
                                            t.inputBg, t.inputFocus,
                                        )}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className={cn('absolute right-3 top-1/2 -translate-y-1/2 transition-colors', t.eyeBtn)}
                                    >
                                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </button>
                                </div>
                            </div>

                            {/* Remember me */}
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="remember"
                                    className="h-3.5 w-3.5 rounded accent-violet-500"
                                />
                                <label htmlFor="remember" className={cn('text-xs cursor-pointer select-none', t.checkLabel)}>
                                    Remember me for 30 days
                                </label>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className={cn(
                                    'mt-2 w-full rounded-lg py-2.5 text-sm font-semibold text-white',
                                    'bg-violet-600 hover:bg-violet-500 active:bg-violet-700',
                                    'transition-all duration-150',
                                    'disabled:opacity-60 disabled:cursor-not-allowed',
                                    'shadow-[0_4px_20px_rgba(124,58,237,0.35)] hover:shadow-[0_4px_24px_rgba(124,58,237,0.55)]',
                                )}
                            >
                                {isLoading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                                        Signing in...
                                    </span>
                                ) : 'Sign In'}
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="my-5 flex items-center gap-3">
                            <div className={cn('h-px flex-1', t.dividerLine)} />
                            <span className={cn('text-xs', t.dividerText)}>Continue with</span>
                            <div className={cn('h-px flex-1', t.dividerLine)} />
                        </div>

                        {/* Social logins */}
                        <div className="grid grid-cols-2 gap-2">
                            {[
                                {
                                    label: 'Facebook',
                                    icon: <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>,
                                },
                                {
                                    label: 'Google',
                                    icon: <svg className="h-4 w-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>,
                                },

                            ].map(({ icon, label }) => (
                                <button
                                    key={label}
                                    type="button"
                                    title={label}
                                    className={cn(
                                        'flex items-center justify-center rounded-lg py-2.5 border transition-all duration-150',
                                        t.socialBg,
                                    )}
                                >
                                    {icon}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Register link */}
                    <p className={cn('mt-5 text-center text-xs', t.registerText)}>
                        Don't have an account?{' '}
                        <Link href="/register" className="text-violet-500 hover:text-violet-400 transition-colors font-medium">
                            Register Now
                        </Link>
                    </p>
                </div>

                {/* Footer */}
                <div className={cn('text-center text-[11px]', t.footerText)}>
                    © 2026-Present, base.admin · All rights reserved.
                </div>
            </div>
        </div>
    )
}