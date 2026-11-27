import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { sendEmailOTP, registerSendOTP, registerTelegramInit, telegramOTPLoginInit, telegramOTPLoginVerify } from '../../../api/auth';
import { useAuthFlow } from '../../../hooks/useAuthFlow';
import { useAuthStore } from '../../../store/useAuthStore';
import {
  HeartHandshake,
  Users,
  X,
  AlertCircle,
  Mail,
  Lock,
  User,
  Phone,
  Eye,
  EyeOff,
  CheckCircle2,
  UserPlus,
  Gift,
} from 'lucide-react';
import { LogoMark } from '../../../components/layout/Logo';
import { GoogleLogo } from './GoogleLogo';
import { TelegramLoginWidget } from './TelegramLoginWidget';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGoogleLogin: () => void;
  onTelegramLogin: (data: Record<string, string | number>) => Promise<void>;
  onEmailLogin: (email: string, password: string) => Promise<void>;
  onEmailOTPLogin: (email: string, otp: string, role: 'parent' | 'nanny') => Promise<void>;
  onRegisterComplete:         (email: string, otp: string) => Promise<void>;
  onRegisterTelegramComplete: (reg_token: string, otp: string) => Promise<void>;
  authLoading: boolean;
  authError: string | null;
  clearError: () => void;
}

export function AuthModal({ isOpen, onClose, onGoogleLogin, onTelegramLogin, onEmailLogin, onEmailOTPLogin, onRegisterComplete, onRegisterTelegramComplete, authLoading, authError, clearError }: AuthModalProps) {
  // Persistent state — sessionStorage orqali sahifa o'zgarsa ham saqlanadi
  const flow = useAuthFlow();
  const { tab, loginMode, otpStep, otpEmail, otpRole, regStep, regOtpMethod, regEmail, regTelegramToken, regTelegramBotLink, tgLoginStep, tgLoginPhone, tgLoginToken, tgLoginBotLink, tgLoginHasTelegram } = flow;

  const [showPw, setShowPw] = useState(false);
  const [showPw2, setShowPw2] = useState(false);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // OTP login state (persistent emas — kodlar xavfsizlik uchun saqlanmaydi)
  const [otpCode, setOtpCode] = useState('');
  const [otpSending, setOtpSending] = useState(false);
  const [otpVerifying, setOtpVerifying] = useState(false);
  const [otpError, setOtpError] = useState('');
  const [otpCountdown, setOtpCountdown] = useState(0);

  // Register form state
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regRole, setRegRole] = useState<'parent' | 'nanny'>('parent');
  const [regPassword, setRegPassword] = useState('');
  const [regPassword2, setRegPassword2] = useState('');
  const [regRefCode, setRegRefCode] = useState(() => new URLSearchParams(window.location.search).get('ref') ?? '');
  const [regError, setRegError] = useState('');

  // Register OTP step state (persistent emas)
  const [regOtpCode, setRegOtpCode] = useState('');
  const [regOtpCountdown, setRegOtpCountdown] = useState(0);
  const [regOtpSending, setRegOtpSending] = useState(false);
  const [regOtpVerifying, setRegOtpVerifying] = useState(false);
  // Telegram OTP state (persistent emas)
  const [regTelegramOtpCode, setRegTelegramOtpCode] = useState('');
  const [regTelegramVerifying, setRegTelegramVerifying] = useState(false);

  // Telegram login state
  const [tgLoginOtp, setTgLoginOtp] = useState('');
  const [tgLoginSending, setTgLoginSending] = useState(false);
  const [tgLoginVerifying, setTgLoginVerifying] = useState(false);
  const [tgLoginError, setTgLoginError] = useState('');

  // Modal yopilganda faqat kirish kodlari va xatolarni tozalash
  // (flow holati — tab, regStep, regTelegramToken — sessionStorage da saqlanadi)
  React.useEffect(() => {
    if (!isOpen) {
      setOtpCode('');
      setOtpError('');
      setOtpCountdown(0);
      setRegOtpCode('');
      setRegOtpCountdown(0);
      setRegTelegramOtpCode('');
    }
  }, [isOpen]);

  const switchTab = (t: 'login' | 'register') => {
    flow.set({ tab: t });
    setLoginError('');
    setRegError('');
    setRegOtpCode('');
    setRegTelegramOtpCode('');
    clearError();
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (!loginEmail || !loginPassword) { setLoginError('Email va parolni kiriting'); return; }
    try {
      await onEmailLogin(loginEmail, loginPassword);
    } catch (err: unknown) {
      setLoginError(err instanceof Error ? err.message : 'Kirish xatosi');
    }
  };

  const switchLoginMode = (mode: 'password' | 'otp' | 'telegram') => {
    flow.set({ loginMode: mode, otpStep: 1, tgLoginStep: 1, tgLoginPhone: '', tgLoginToken: '', tgLoginBotLink: '', tgLoginHasTelegram: false });
    setLoginError('');
    setOtpError('');
    setOtpCode('');
    setTgLoginError('');
    setTgLoginOtp('');
    clearError();
  };

  const handleTgLoginInit = async (e: React.FormEvent) => {
    e.preventDefault();
    const phone = tgLoginPhone.trim();
    if (!phone) { setTgLoginError('Telefon raqamingizni kiriting'); return; }
    setTgLoginError('');
    setTgLoginSending(true);
    try {
      const res = await telegramOTPLoginInit(tgLoginPhone);
      flow.set({ tgLoginStep: 2, tgLoginToken: res.login_token, tgLoginBotLink: res.bot_link, tgLoginHasTelegram: res.has_telegram });
    } catch (err: unknown) {
      setTgLoginError(err instanceof Error ? err.message : 'Xatolik yuz berdi');
    } finally {
      setTgLoginSending(false);
    }
  };

  const handleTgLoginVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (tgLoginOtp.length !== 6) { setTgLoginError('6 raqamli kodni kiriting'); return; }
    setTgLoginVerifying(true);
    setTgLoginError('');
    try {
      const data = await telegramOTPLoginVerify(tgLoginToken, tgLoginOtp);
      useAuthStore.getState().setDjangoUser(data.user);
      useAuthStore.getState().setRole(data.user.role as 'parent' | 'nanny' | 'admin');
      onClose();
    } catch (err: unknown) {
      setTgLoginError(err instanceof Error ? err.message : 'Kod noto\'g\'ri');
    } finally {
      setTgLoginVerifying(false);
    }
  };

  const startOtpCountdown = () => {
    setOtpCountdown(60);
    const id = setInterval(() => {
      setOtpCountdown(c => {
        if (c <= 1) { clearInterval(id); return 0; }
        return c - 1;
      });
    }, 1000);
  };

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError('');
    if (!otpEmail) { setOtpError('Email manzilni kiriting'); return; }
    setOtpSending(true);
    try {
      await sendEmailOTP(otpEmail);
      flow.set({ otpStep: 2 });
      startOtpCountdown();
    } catch (err: unknown) {
      setOtpError(err instanceof Error ? err.message : 'Kod yuborishda xatolik');
    } finally {
      setOtpSending(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError('');
    if (otpCode.length !== 6) { setOtpError('6 raqamli kodni kiriting'); return; }
    setOtpVerifying(true);
    try {
      await onEmailOTPLogin(otpEmail, otpCode, otpRole);
    } catch (err: unknown) {
      setOtpError(err instanceof Error ? err.message : 'Noto\'g\'ri kod');
    } finally {
      setOtpVerifying(false);
    }
  };

  const handleResendOTP = async () => {
    if (otpCountdown > 0) return;
    setOtpError('');
    setOtpSending(true);
    try {
      await sendEmailOTP(otpEmail);
      startOtpCountdown();
      setOtpCode('');
    } catch (err: unknown) {
      setOtpError(err instanceof Error ? err.message : 'Kod qayta yuborishda xatolik');
    } finally {
      setOtpSending(false);
    }
  };

  const startRegOtpCountdown = () => {
    setRegOtpCountdown(60);
    const id = setInterval(() => {
      setRegOtpCountdown(c => {
        if (c <= 1) { clearInterval(id); return 0; }
        return c - 1;
      });
    }, 1000);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    if (!regName.trim()) { setRegError('Ism-sharifingizni kiriting'); return; }
    if (!regEmail) { setRegError('Email manzilni kiriting'); return; }
    if (regPassword.length < 8) { setRegError('Parol kamida 8 ta belgidan iborat bo\'lishi kerak'); return; }
    if (regPassword !== regPassword2) { setRegError('Parollar mos kelmadi'); return; }
    setRegOtpSending(true);
    const payload = { email: regEmail, name: regName, phone: regPhone || undefined, role: regRole, password: regPassword, password2: regPassword2, ref_code: regRefCode || undefined };
    try {
      if (regOtpMethod === 'telegram') {
        const result = await registerTelegramInit(payload);
        flow.set({ regTelegramToken: result.reg_token, regTelegramBotLink: result.bot_link, regStep: 'telegram-otp' });
      } else {
        await registerSendOTP(payload);
        flow.set({ regStep: 'otp' });
        startRegOtpCountdown();
      }
    } catch (err: unknown) {
      setRegError(err instanceof Error ? err.message : 'Ro\'yxatdan o\'tishda xato');
    } finally {
      setRegOtpSending(false);
    }
  };

  const handleRegisterTelegramVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    if (regTelegramOtpCode.length !== 6) { setRegError('6 raqamli kodni kiriting'); return; }
    setRegTelegramVerifying(true);
    try {
      await onRegisterTelegramComplete(regTelegramToken, regTelegramOtpCode);
    } catch (err: unknown) {
      setRegError(err instanceof Error ? err.message : 'Noto\'g\'ri kod');
    } finally {
      setRegTelegramVerifying(false);
    }
  };

  const handleRegisterVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    if (regOtpCode.length !== 6) { setRegError('6 raqamli kodni kiriting'); return; }
    setRegOtpVerifying(true);
    try {
      await onRegisterComplete(regEmail, regOtpCode);
    } catch (err: unknown) {
      setRegError(err instanceof Error ? err.message : 'Noto\'g\'ri kod');
    } finally {
      setRegOtpVerifying(false);
    }
  };

  const handleRegisterResendOTP = async () => {
    if (regOtpCountdown > 0) return;
    setRegError('');
    setRegOtpSending(true);
    try {
      await registerSendOTP({ email: regEmail, name: regName, phone: regPhone || undefined, role: regRole, password: regPassword, password2: regPassword2, ref_code: regRefCode || undefined });
      startRegOtpCountdown();
      setRegOtpCode('');
    } catch (err: unknown) {
      setRegError(err instanceof Error ? err.message : 'Kod qayta yuborishda xatolik');
    } finally {
      setRegOtpSending(false);
    }
  };

  const inputCls = 'w-full border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-brand-600/15 focus:border-brand-600 transition-all bg-slate-50 focus:bg-white';
  const iconWrap = 'absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 14 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 14 }}
            transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
            className="bg-white rounded-[2rem] w-full max-w-md shadow-brand-lg border border-slate-200/80 overflow-hidden"
          >
            {/* Header */}
            <div className="relative bg-brand-900 px-8 pt-7 pb-6">
              <button
                onClick={onClose}
                aria-label="Yopish"
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="mb-4 inline-flex items-center gap-2.5">
                <LogoMark className="w-10 h-10" />
                <span className="text-lg font-extrabold tracking-tight text-white">Parvona</span>
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-white">
                {tab === 'login' ? 'Xush kelibsiz' : "Ro'yxatdan o'tish"}
              </h2>
              <p className="text-brand-200/90 text-sm mt-1">
                {tab === 'login' ? 'Hisobingizga kiring' : "Parvonaga qo'shiling"}
              </p>

              {/* Tab selector */}
              <div className="flex gap-1 mt-5 bg-white/10 p-1 rounded-xl">
                {(['login', 'register'] as const).map(t => (
                  <button
                    key={t}
                    onClick={() => switchTab(t)}
                    className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${tab === t ? 'bg-white text-brand-900 shadow-sm' : 'text-white/80 hover:text-white'}`}
                  >
                    {t === 'login' ? 'Kirish' : "Ro'yxatdan o'tish"}
                  </button>
                ))}
              </div>
            </div>

            {/* Body */}
            <div className="px-8 py-6 max-h-[70vh] overflow-y-auto">
              <AnimatePresence mode="wait">
                {/* ── LOGIN TAB ── */}
                {tab === 'login' && (
                  <motion.div
                    key="login"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4"
                  >
                    {/* Kirish usuli toggle */}
                    <div className="flex gap-1 bg-slate-100 p-1 rounded-xl">
                      <button
                        type="button"
                        onClick={() => switchLoginMode('password')}
                        className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${loginMode === 'password' ? 'bg-white text-brand-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                      >
                        <Lock className="w-3.5 h-3.5" />
                        Parol
                      </button>
                      <button
                        type="button"
                        onClick={() => switchLoginMode('otp')}
                        className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${loginMode === 'otp' ? 'bg-white text-brand-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Email OTP
                      </button>
                      <button
                        type="button"
                        onClick={() => switchLoginMode('telegram')}
                        className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${loginMode === 'telegram' ? 'bg-white text-[#229ED9] shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.16 13.26l-2.95-.924c-.64-.203-.658-.64.136-.954l11.57-4.46c.537-.194 1.006.131.978.299z"/>
                        </svg>
                        Telegram
                      </button>
                    </div>

                    {/* ── Parol bilan kirish ── */}
                    {loginMode === 'password' && (
                      <form onSubmit={handleEmailLogin} className="space-y-4">
                        <div className="relative">
                          <span className={iconWrap}><Mail className="w-4 h-4" /></span>
                          <input
                            type="email"
                            placeholder="Email manzilingiz"
                            value={loginEmail}
                            onChange={e => setLoginEmail(e.target.value)}
                            className={`${inputCls} pl-10`}
                            autoComplete="email"
                          />
                        </div>
                        <div className="relative">
                          <span className={iconWrap}><Lock className="w-4 h-4" /></span>
                          <input
                            type={showPw ? 'text' : 'password'}
                            placeholder="Parolingiz"
                            value={loginPassword}
                            onChange={e => setLoginPassword(e.target.value)}
                            className={`${inputCls} pl-10 pr-10`}
                            autoComplete="current-password"
                          />
                          <button type="button" onClick={() => setShowPw(p => !p)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                            {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                        {(loginError || authError) && (
                          <div className="flex items-start gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm">
                            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{loginError || authError}</span>
                          </div>
                        )}
                        <button
                          type="submit"
                          disabled={authLoading}
                          className="w-full bg-brand-700 hover:bg-brand-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                        >
                          {authLoading ? <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : 'Kirish'}
                        </button>
                      </form>
                    )}

                    {/* ── Email OTP bilan kirish ── */}
                    {loginMode === 'otp' && (
                      <div className="space-y-4">
                        {/* Rol tanlash */}
                        <div className="grid grid-cols-2 gap-2">
                          {(['parent', 'nanny'] as const).map(r => (
                            <button
                              key={r}
                              type="button"
                              onClick={() => flow.set({ otpRole: r })}
                              className={`py-2.5 rounded-xl text-sm font-semibold border-2 transition-all inline-flex items-center justify-center gap-2 ${otpRole === r ? 'border-brand-600 bg-brand-50 text-brand-800' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}
                            >
                              {r === 'parent' ? <Users className="w-4 h-4" /> : <HeartHandshake className="w-4 h-4" />}
                              {r === 'parent' ? 'Ota-ona' : 'Mutaxassis'}
                            </button>
                          ))}
                        </div>

                        {otpStep === 1 && (
                          <form onSubmit={handleSendOTP} className="space-y-3">
                            <div className="relative">
                              <span className={iconWrap}><Mail className="w-4 h-4" /></span>
                              <input
                                type="email"
                                placeholder="Email manzilingiz"
                                value={otpEmail}
                                onChange={e => flow.set({ otpEmail: e.target.value })}
                                className={`${inputCls} pl-10`}
                                autoComplete="email"
                              />
                            </div>
                            {otpError && (
                              <div className="flex items-start gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm">
                                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                                <span>{otpError}</span>
                              </div>
                            )}
                            <button
                              type="submit"
                              disabled={otpSending}
                              className="w-full bg-brand-700 hover:bg-brand-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                            >
                              {otpSending ? <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : 'Kod yuborish'}
                            </button>
                          </form>
                        )}

                        {otpStep === 2 && (
                          <form onSubmit={handleVerifyOTP} className="space-y-3">
                            <div className="text-center p-3 bg-brand-50 rounded-xl text-sm text-brand-800 font-medium">
                              <Mail className="w-4 h-4 inline mr-1.5 -mt-0.5" />
                              <span className="font-bold">{otpEmail}</span> ga 6 raqamli kod yuborildi
                            </div>
                            <input
                              type="text"
                              inputMode="numeric"
                              pattern="[0-9]{6}"
                              maxLength={6}
                              placeholder="_ _ _ _ _ _"
                              value={otpCode}
                              onChange={e => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                              className={`${inputCls} text-center text-2xl font-bold tracking-[0.5em] py-4`}
                              autoComplete="one-time-code"
                              autoFocus
                            />
                            {otpError && (
                              <div className="flex items-start gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm">
                                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                                <span>{otpError}</span>
                              </div>
                            )}
                            <button
                              type="submit"
                              disabled={otpVerifying || otpCode.length !== 6}
                              className="w-full bg-brand-700 hover:bg-brand-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                            >
                              {otpVerifying ? <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : 'Tasdiqlash'}
                            </button>
                            <div className="flex items-center justify-between text-sm">
                              <button type="button" onClick={() => { flow.set({ otpStep: 1 }); setOtpCode(''); setOtpError(''); }} className="text-slate-500 hover:text-slate-700">
                                ← Email o'zgartirish
                              </button>
                              <button
                                type="button"
                                onClick={handleResendOTP}
                                disabled={otpCountdown > 0 || otpSending}
                                className="text-brand-700 font-semibold hover:underline disabled:text-slate-400 disabled:no-underline"
                              >
                                {otpCountdown > 0 ? `Qayta yuborish (${otpCountdown}s)` : 'Qayta yuborish'}
                              </button>
                            </div>
                          </form>
                        )}
                      </div>
                    )}

                    {/* ── Telegram OTP bilan kirish ── */}
                    {loginMode === 'telegram' && (
                      <div className="space-y-4">
                        {tgLoginStep === 1 && (
                          <form onSubmit={handleTgLoginInit} className="space-y-3">
                            <div className="p-3 bg-[#229ED9]/10 rounded-xl text-sm text-[#1a7aaa] font-medium flex items-start gap-2">
                              <svg className="w-4 h-4 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.16 13.26l-2.95-.924c-.64-.203-.658-.64.136-.954l11.57-4.46c.537-.194 1.006.131.978.299z"/>
                              </svg>
                              Hisobingizga bog'liq Telegram profilingizga OTP yuboriladi
                            </div>
                            <div className="relative">
                              <span className={iconWrap}><Phone className="w-4 h-4" /></span>
                              <input
                                type="tel"
                                placeholder="+998 XX XXX XX XX"
                                value={tgLoginPhone}
                                onChange={e => flow.set({ tgLoginPhone: e.target.value })}
                                className={`${inputCls} pl-10`}
                                autoComplete="tel"
                                autoFocus
                              />
                            </div>
                            {tgLoginError && (
                              <div className="flex items-start gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm">
                                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                                <span>{tgLoginError}</span>
                              </div>
                            )}
                            <button
                              type="submit"
                              disabled={tgLoginSending || !tgLoginPhone}
                              className="w-full bg-[#229ED9] hover:bg-[#1a8bbf] disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                            >
                              {tgLoginSending
                                ? <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                                : 'Telegram ga kod yuborish'}
                            </button>
                          </form>
                        )}

                        {tgLoginStep === 2 && (
                          <form onSubmit={handleTgLoginVerify} className="space-y-3">
                            {tgLoginHasTelegram ? (
                              <div className="p-3 bg-green-50 border border-green-200 rounded-xl text-sm text-green-700 flex items-start gap-2">
                                <svg className="w-4 h-4 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.16 13.26l-2.95-.924c-.64-.203-.658-.64.136-.954l11.57-4.46c.537-.194 1.006.131.978.299z"/>
                                </svg>
                                Telegram profilingizga kod yuborildi. Yoki botga o'ting:
                              </div>
                            ) : (
                              <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-sm text-blue-700 flex items-start gap-2">
                                <svg className="w-4 h-4 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.16 13.26l-2.95-.924c-.64-.203-.658-.64.136-.954l11.57-4.46c.537-.194 1.006.131.978.299z"/>
                                </svg>
                                Quyidagi tugma orqali botga o'ting va kodni oling:
                              </div>
                            )}
                            <a
                              href={tgLoginBotLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-center gap-3 w-full bg-[#229ED9] hover:bg-[#1a8bbf] text-white py-3.5 rounded-xl font-bold transition-colors"
                            >
                              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.16 13.26l-2.95-.924c-.64-.203-.658-.64.136-.954l11.57-4.46c.537-.194 1.006.131.978.299z"/>
                              </svg>
                              @Enagamuzbot ga o'tish
                            </a>
                            <div className="relative">
                              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
                              <div className="relative flex justify-center text-xs text-slate-400 bg-white px-2">Botdan kelgan kodni kiriting</div>
                            </div>
                            <input
                              type="text"
                              inputMode="numeric"
                              maxLength={6}
                              placeholder="_ _ _ _ _ _"
                              value={tgLoginOtp}
                              onChange={e => setTgLoginOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                              className={`${inputCls} text-center text-2xl font-bold tracking-[0.5em] py-4`}
                              autoFocus
                            />
                            {tgLoginError && (
                              <div className="flex items-start gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm">
                                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                                <span>{tgLoginError}</span>
                              </div>
                            )}
                            <button
                              type="submit"
                              disabled={tgLoginVerifying || tgLoginOtp.length !== 6}
                              className="w-full bg-[#229ED9] hover:bg-[#1a8bbf] disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                            >
                              {tgLoginVerifying
                                ? <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                                : 'Tasdiqlash'}
                            </button>
                            <button type="button" onClick={() => { flow.set({ tgLoginStep: 1 }); setTgLoginOtp(''); setTgLoginError(''); }} className="w-full text-sm text-slate-500 hover:text-slate-700">
                              ← Telefon raqamni o'zgartirish
                            </button>
                          </form>
                        )}
                      </div>
                    )}

                    {/* Divider */}
                    <div className="flex items-center gap-3 my-2">
                      <div className="flex-1 h-px bg-slate-200" />
                      <span className="text-xs text-slate-400 font-medium">yoki</span>
                      <div className="flex-1 h-px bg-slate-200" />
                    </div>

                    <button
                      type="button"
                      onClick={onGoogleLogin}
                      disabled={authLoading}
                      className="w-full bg-white border border-slate-300 hover:border-brand-400 hover:bg-brand-50/50 text-slate-800 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                      <GoogleLogo />
                      Google orqali kirish
                    </button>

                    {/* Telegram Login Widget */}
                    <TelegramLoginWidget
                      onAuth={onTelegramLogin}
                      disabled={authLoading}
                    />

                    <p className="text-center text-sm text-slate-500">
                      Hisobingiz yo'qmi?{' '}
                      <button type="button" onClick={() => switchTab('register')} className="text-brand-700 font-semibold hover:underline">
                        Ro'yxatdan o'ting
                      </button>
                    </p>
                  </motion.div>
                )}

                {/* ── REGISTER TAB ── */}
                {tab === 'register' && (
                  <motion.div
                    key="register"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.18 }}
                  >
                    {/* ── Telegram OTP bosqichi ── */}
                    {regStep === 'telegram-otp' && (
                      <form onSubmit={handleRegisterTelegramVerify} className="space-y-4">
                        <div className="text-center p-4 bg-blue-50 rounded-2xl">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <svg className="w-6 h-6 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.16 13.26l-2.95-.924c-.64-.203-.658-.64.136-.954l11.57-4.46c.537-.194 1.006.131.978.299z"/>
                            </svg>
                          </div>
                          <p className="text-sm font-semibold text-slate-700">Telegram orqali tasdiqlash</p>
                          <p className="text-xs text-slate-500 mt-1">Quyidagi tugma orqali botga o'ting va OTP kodni oling</p>
                        </div>

                        <a
                          href={regTelegramBotLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-3 w-full bg-[#229ED9] hover:bg-[#1a8bbf] text-white py-3.5 rounded-xl font-bold transition-colors"
                        >
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.16 13.26l-2.95-.924c-.64-.203-.658-.64.136-.954l11.57-4.46c.537-.194 1.006.131.978.299z"/>
                          </svg>
                          @Enagamuzbot ga o'tish
                        </a>

                        <div className="relative">
                          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
                          <div className="relative flex justify-center text-xs text-slate-400 bg-white px-2">Botdan kelgan kodni kiriting</div>
                        </div>

                        <input
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]{6}"
                          maxLength={6}
                          placeholder="_ _ _ _ _ _"
                          value={regTelegramOtpCode}
                          onChange={e => setRegTelegramOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                          className={`${inputCls} text-center text-2xl font-bold tracking-[0.5em] py-4`}
                          autoComplete="one-time-code"
                        />

                        {(regError || authError) && (
                          <div className="flex items-start gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm">
                            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{regError || authError}</span>
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={regTelegramVerifying || regTelegramOtpCode.length !== 6}
                          className="w-full bg-brand-700 hover:bg-brand-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                        >
                          {regTelegramVerifying
                            ? <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                            : <><CheckCircle2 className="w-4 h-4" /> Tasdiqlash</>
                          }
                        </button>

                        <button
                          type="button"
                          onClick={() => { flow.set({ regStep: 'form', regTelegramToken: '', regTelegramBotLink: '' }); setRegTelegramOtpCode(''); setRegError(''); clearError(); }}
                          className="w-full text-sm text-slate-500 hover:text-slate-700 py-1"
                        >
                          ← Orqaga
                        </button>
                      </form>
                    )}

                    {/* ── Email OTP tasdiqlash bosqichi ── */}
                    {regStep === 'otp' && (
                      <form onSubmit={handleRegisterVerifyOTP} className="space-y-4">
                        <div className="text-center p-4 bg-brand-50 rounded-2xl">
                          <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Mail className="w-6 h-6 text-brand-700" />
                          </div>
                          <p className="text-sm font-semibold text-slate-800">Emailingizni tasdiqlang</p>
                          <p className="text-xs text-slate-600 mt-1">
                            <span className="font-bold text-brand-800">{regEmail}</span> manziliga 6 raqamli kod yuborildi
                          </p>
                        </div>

                        <input
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]{6}"
                          maxLength={6}
                          placeholder="_ _ _ _ _ _"
                          value={regOtpCode}
                          onChange={e => setRegOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                          className={`${inputCls} text-center text-2xl font-bold tracking-[0.5em] py-4`}
                          autoComplete="one-time-code"
                          autoFocus
                        />

                        {(regError || authError) && (
                          <div className="flex items-start gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm">
                            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{regError || authError}</span>
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={regOtpVerifying || regOtpCode.length !== 6}
                          className="w-full bg-brand-700 hover:bg-brand-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                        >
                          {regOtpVerifying
                            ? <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                            : <><CheckCircle2 className="w-4 h-4" /> Emailni tasdiqlash</>
                          }
                        </button>

                        <div className="flex items-center justify-between text-sm">
                          <button
                            type="button"
                            onClick={() => { flow.set({ regStep: 'form' }); setRegOtpCode(''); setRegError(''); clearError(); }}
                            className="text-slate-500 hover:text-slate-700"
                          >
                            ← Orqaga
                          </button>
                          <button
                            type="button"
                            onClick={handleRegisterResendOTP}
                            disabled={regOtpCountdown > 0 || regOtpSending}
                            className="text-brand-700 font-semibold hover:underline disabled:text-slate-400 disabled:no-underline"
                          >
                            {regOtpSending
                              ? 'Yuborilmoqda...'
                              : regOtpCountdown > 0
                                ? `Qayta yuborish (${regOtpCountdown}s)`
                                : 'Qayta yuborish'}
                          </button>
                        </div>
                      </form>
                    )}

                    {/* ── Ro'yxatdan o'tish formasi ── */}
                    {regStep === 'form' && (
                      <form onSubmit={handleRegister} className="space-y-4">
                        {/* Role selector */}
                        <div>
                          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Siz kim sifatida ro'yxatdan o'tyapsiz?</p>
                          <div className="grid grid-cols-2 gap-3">
                            {([
                              { v: 'parent', icon: Users, label: 'Ota-ona', desc: 'Yordamchi izlayman' },
                              { v: 'nanny',  icon: HeartHandshake, label: 'Mutaxassis', desc: 'Ish izlayman' },
                            ] as const).map(opt => {
                              const RoleIcon = opt.icon;
                              return (
                                <button
                                  key={opt.v}
                                  type="button"
                                  onClick={() => setRegRole(opt.v)}
                                  className={`p-3 rounded-2xl border-2 text-left transition-all ${regRole === opt.v ? 'border-brand-600 bg-brand-50' : 'border-slate-200 hover:border-slate-300'}`}
                                >
                                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 ${regRole === opt.v ? 'bg-brand-700 text-white' : 'bg-slate-100 text-slate-600'}`}>
                                    <RoleIcon className="w-4 h-4" aria-hidden />
                                  </div>
                                  <p className="text-sm font-bold text-slate-900">{opt.label}</p>
                                  <p className="text-xs text-slate-500">{opt.desc}</p>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Name */}
                        <div className="relative">
                          <span className={iconWrap}><User className="w-4 h-4" /></span>
                          <input
                            type="text"
                            placeholder="To'liq ism-sharifingiz"
                            value={regName}
                            onChange={e => setRegName(e.target.value)}
                            className={`${inputCls} pl-10`}
                            autoComplete="name"
                          />
                        </div>

                        {/* Email */}
                        <div className="relative">
                          <span className={iconWrap}><Mail className="w-4 h-4" /></span>
                          <input
                            type="email"
                            placeholder="Email manzilingiz"
                            value={regEmail}
                            onChange={e => flow.set({ regEmail: e.target.value })}
                            className={`${inputCls} pl-10`}
                            autoComplete="email"
                          />
                        </div>

                        {/* Phone (optional) */}
                        <div className="relative">
                          <span className={iconWrap}><Phone className="w-4 h-4" /></span>
                          <input
                            type="tel"
                            placeholder="Telefon raqam (ixtiyoriy)"
                            value={regPhone}
                            onChange={e => setRegPhone(e.target.value)}
                            className={`${inputCls} pl-10`}
                            autoComplete="tel"
                          />
                        </div>

                        {/* Password */}
                        <div className="relative">
                          <span className={iconWrap}><Lock className="w-4 h-4" /></span>
                          <input
                            type={showPw ? 'text' : 'password'}
                            placeholder="Parol (kamida 8 belgi)"
                            value={regPassword}
                            onChange={e => setRegPassword(e.target.value)}
                            className={`${inputCls} pl-10 pr-10`}
                            autoComplete="new-password"
                          />
                          <button type="button" onClick={() => setShowPw(p => !p)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                            {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>

                        {/* Confirm password */}
                        <div className="relative">
                          <span className={iconWrap}><Lock className="w-4 h-4" /></span>
                          <input
                            type={showPw2 ? 'text' : 'password'}
                            placeholder="Parolni tasdiqlang"
                            value={regPassword2}
                            onChange={e => setRegPassword2(e.target.value)}
                            className={`${inputCls} pl-10 pr-10`}
                            autoComplete="new-password"
                          />
                          <button type="button" onClick={() => setShowPw2(p => !p)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                            {showPw2 ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>

                        {/* Referral code (optional) */}
                        <div className="relative">
                          <span className={iconWrap}><Gift className="w-4 h-4" /></span>
                          <input
                            type="text"
                            placeholder="Referal kod (ixtiyoriy)"
                            value={regRefCode}
                            onChange={e => setRegRefCode(e.target.value.toUpperCase())}
                            className={`${inputCls} pl-10`}
                            maxLength={12}
                          />
                        </div>

                        {/* OTP usul tanlash */}
                        <div>
                          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Tasdiqlash usuli</p>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => flow.set({ regOtpMethod: 'email' })}
                              className={`py-2.5 rounded-xl text-sm font-semibold border-2 transition-all flex items-center justify-center gap-2 ${regOtpMethod === 'email' ? 'border-brand-600 bg-brand-50 text-brand-800' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}
                            >
                              <Mail className="w-4 h-4" /> Email OTP
                            </button>
                            <button
                              type="button"
                              onClick={() => flow.set({ regOtpMethod: 'telegram' })}
                              className={`py-2.5 rounded-xl text-sm font-semibold border-2 transition-all flex items-center justify-center gap-2 ${regOtpMethod === 'telegram' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-200 text-slate-500 hover:border-slate-300'}`}
                            >
                              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.16 13.26l-2.95-.924c-.64-.203-.658-.64.136-.954l11.57-4.46c.537-.194 1.006.131.978.299z"/>
                              </svg>
                              Telegram OTP
                            </button>
                          </div>
                        </div>

                        {/* Password strength indicator */}
                        {regPassword.length > 0 && (
                          <div className="space-y-1">
                            <div className="flex gap-1">
                              {[1,2,3,4].map(i => (
                                <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${
                                  regPassword.length >= i * 3
                                    ? i <= 1 ? 'bg-red-400' : i <= 2 ? 'bg-amber-400' : i <= 3 ? 'bg-blue-400' : 'bg-green-500'
                                    : 'bg-slate-200'
                                }`} />
                              ))}
                            </div>
                            <p className="text-xs text-slate-400">
                              {regPassword.length < 4 ? 'Juda qisqa' : regPassword.length < 7 ? 'O\'rtacha' : regPassword.length < 10 ? 'Yaxshi' : 'Kuchli parol'}
                            </p>
                          </div>
                        )}

                        {(regError || authError) && (
                          <div className="flex items-start gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm">
                            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{regError || authError}</span>
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={regOtpSending}
                          className="w-full bg-brand-700 hover:bg-brand-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                        >
                          {regOtpSending ? (
                            <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                          ) : (
                            <><UserPlus className="w-4 h-4" /> Davom etish</>
                          )}
                        </button>

                        {/* Divider */}
                        <div className="flex items-center gap-3 my-2">
                          <div className="flex-1 h-px bg-slate-200" />
                          <span className="text-xs text-slate-400 font-medium">yoki</span>
                          <div className="flex-1 h-px bg-slate-200" />
                        </div>

                        <button
                          type="button"
                          onClick={onGoogleLogin}
                          disabled={regOtpSending}
                          className="w-full bg-white border border-slate-300 hover:border-brand-400 hover:bg-brand-50/50 text-slate-800 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                        >
                          <GoogleLogo />
                          Google orqali ro'yxatdan o'tish
                        </button>

                        <p className="text-center text-sm text-slate-500">
                          Hisobingiz bormi?{' '}
                          <button type="button" onClick={() => switchTab('login')} className="text-brand-700 font-semibold hover:underline">
                            Kiring
                          </button>
                        </p>
                      </form>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <p className="text-xs text-center text-slate-400 mt-4">
                Davom etish orqali siz Foydalanish shartlari va Maxfiylik siyosatiga rozilik bildirasiz.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
