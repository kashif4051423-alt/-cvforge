import React, { useState } from 'react';
import { X, Download, Loader2, CheckCircle, Mail } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { COLOR_THEMES } from '../../data/templates';

export default function AuthModal({ onClose, onSuccess, colorTheme = 'blue', reason = 'download' }) {
  const { signIn, signUp, signInGoogle } = useAuth();
  const [tab, setTab]           = useState('signin');
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [signupDone, setSignupDone] = useState(false);
  const [signupEmail, setSignupEmail] = useState('');

  const theme = COLOR_THEMES.find(t => t.id === colorTheme) || COLOR_THEMES.find(t => t.id === 'blue');

  // Map Supabase error codes to friendly messages
  const friendlyError = (msg) => {
    if (!msg) return 'Something went wrong. Please try again.';
    if (msg.includes('Failed to fetch') || msg.includes('NetworkError') || msg.includes('fetch'))
      return 'Connection failed. Check your internet and try again.';
    if (msg.includes('Invalid login credentials') || msg.includes('invalid_credentials'))
      return 'Incorrect email or password. Please try again.';
    if (msg.includes('Email not confirmed'))
      return 'Please confirm your email first. Check your inbox for a confirmation link.';
    if (msg.includes('User already registered') || msg.includes('already been registered'))
      return 'An account with this email already exists. Try signing in instead.';
    if (msg.includes('Password should be at least'))
      return 'Password must be at least 6 characters.';
    if (msg.includes('Unable to validate email address'))
      return 'Please enter a valid email address.';
    if (msg.includes('not configured') || msg.includes('placeholder'))
      return 'Authentication is not configured yet. Add your Supabase credentials to the .env file.';
    if (msg.includes('rate limit') || msg.includes('too many'))
      return 'Too many attempts. Please wait a minute and try again.';
    return msg;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const fd = new FormData(e.target);
    const email = fd.get('email');
    const password = fd.get('password');

    try {
      if (tab === 'signup') {
        const name = fd.get('name');
        const data = await signUp(name, email, password);
        // If email confirmation is required, show success state
        if (data?.user && !data.session) {
          setSignupEmail(email);
          setSignupDone(true);
        } else {
          // Email confirmation disabled — user is logged in immediately
          onSuccess?.();
          onClose();
        }
      } else {
        await signIn(email, password);
        onSuccess?.();
        onClose();
      }
    } catch (err) {
      setError(friendlyError(err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError('');
    try {
      await signInGoogle();
      // Google OAuth redirects — modal will close via redirect
    } catch (err) {
      setError(friendlyError(err.message));
    }
  };

  const inp = "w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all text-sm";

  // ── Email confirmation sent state ─────────────────────────────────────────
  if (signupDone) {
    return (
      <div className="fixed inset-0 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" style={{ zIndex: 9999 }}
        onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden" style={{ animation: 'modalIn .2s ease-out' }}>
          <div className="h-1" style={{ background: `linear-gradient(90deg,${theme.primary},${theme.accent})` }} />
          <div className="p-8 text-center">
            <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-blue-50">
              <Mail size={28} color={theme.primary} />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Check your email</h2>
            <p className="text-sm text-slate-500 mb-2">
              We sent a confirmation link to:
            </p>
            <p className="text-sm font-bold text-slate-800 mb-4">{signupEmail}</p>
            <p className="text-xs text-slate-400 mb-6">
              Click the link in the email to activate your account, then come back and sign in.
            </p>
            <button onClick={() => { setSignupDone(false); setTab('signin'); }}
              className="w-full py-3 rounded-xl text-white font-semibold text-sm"
              style={{ background: `linear-gradient(135deg,${theme.primary},${theme.accent})` }}>
              Go to Sign In
            </button>
            <button onClick={onClose} className="mt-3 text-xs text-slate-400 hover:text-slate-600 transition-colors">
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Main modal ────────────────────────────────────────────────────────────
  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      style={{ zIndex: 9999 }}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden" style={{ animation: 'modalIn .2s ease-out' }}>
        <div className="h-1" style={{ background: `linear-gradient(90deg,${theme.primary},${theme.accent})` }} />

        <div className="p-7 relative">
          <button onClick={onClose} className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors">
            <X size={16} />
          </button>

          {/* Header */}
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-2xl mx-auto mb-3 flex items-center justify-center" style={{ background: theme.light }}>
              <Download size={22} style={{ color: theme.primary }} />
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              {reason === 'download' ? 'Sign in to Download' : 'Welcome to kashCVBuilder'}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {reason === 'download'
                ? 'Create a free account to export your resume as PDF.'
                : 'Sign in to save and manage your resumes.'}
            </p>
          </div>

          {/* Google OAuth — requires Google provider enabled in Supabase Dashboard → Authentication → Providers */}
          <button onClick={handleGoogle}
            className="w-full flex items-center justify-center gap-2.5 py-2.5 mb-4 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-all">
            <svg width="18" height="18" viewBox="0 0 48 48">
              <path fill="#FFC107" d="M43.6 20H24v8h11.3C33.6 33.1 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.5 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 19.7-8 19.7-20 0-1.3-.1-2.7-.1-4z"/>
              <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 15.1 18.9 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.5 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
              <path fill="#4CAF50" d="M24 44c5.2 0 9.9-1.9 13.5-5l-6.2-5.2C29.4 35.6 26.8 36 24 36c-5.2 0-9.6-2.9-11.3-7.1l-6.6 5.1C9.8 39.8 16.4 44 24 44z"/>
              <path fill="#1976D2" d="M43.6 20H24v8h11.3c-.9 2.5-2.6 4.6-4.8 6l6.2 5.2C40.5 35.5 44 30.2 44 24c0-1.3-.1-2.7-.4-4z"/>
            </svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-xs text-slate-400">or</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          {/* Tabs */}
          <div className="flex rounded-xl bg-slate-100 p-1 mb-5">
            {['signin', 'signup'].map(t => (
              <button key={t} type="button" onClick={() => { setTab(t); setError(''); }}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${tab === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                {t === 'signin' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-start gap-2 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-3 py-2.5 mb-4">
              <span className="shrink-0 mt-0.5">⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            {tab === 'signup' && (
              <input name="name" type="text" placeholder="Full Name" required className={inp} />
            )}
            <input name="email" type="email" placeholder="Email address" required className={inp} autoComplete="email" />
            <input name="password" type="password" placeholder="Password (min 6 chars)" required minLength={6} className={inp} autoComplete={tab === 'signup' ? 'new-password' : 'current-password'} />
            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all hover:opacity-90 active:scale-[.98] disabled:opacity-60"
              style={{ background: `linear-gradient(135deg,${theme.primary},${theme.accent})` }}>
              {loading && <Loader2 size={16} className="animate-spin" />}
              {loading ? 'Please wait…' : tab === 'signin' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-xs text-slate-400 mt-4">
            {tab === 'signin' ? "Don't have an account? " : 'Already have an account? '}
            <button type="button" onClick={() => { setTab(tab === 'signin' ? 'signup' : 'signin'); setError(''); }}
              className="font-semibold hover:underline" style={{ color: theme.primary }}>
              {tab === 'signin' ? 'Sign Up Free' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
