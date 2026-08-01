import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { signInWithEmailAndPassword, signInWithPopup, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, googleProvider } from '../../services/firebase';
import { useNavigate, useLocation } from 'react-router-dom';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from?.pathname || '/user';

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    setError('');
    
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Wait for auth state change to handle redirection in AppRoutes or ProtectedRoute
      navigate(from, { replace: true });
    } catch (signInErr: any) {
      // If sign in fails (e.g., user not found), automatically try to register them
      try {
        await createUserWithEmailAndPassword(auth, email, password);
        navigate(from, { replace: true });
      } catch (createErr: any) {
        if (createErr.code === 'auth/email-already-in-use') {
          // If the email is already in use, then the initial sign in failed due to a wrong password
          setError('Invalid password for this account. Please try again.');
        } else {
          setError(createErr.message || 'Failed to authenticate.');
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      await signInWithPopup(auth, googleProvider);
      navigate(from, { replace: true });
    } catch (err: any) {
      setError(err.message || 'Failed to sign in with Google.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#edf4fc] via-[#f4f8fd] to-[#eaf2fb] text-slate-800 antialiased font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Background Ambience */}
      <div 
        aria-hidden="true" 
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-100/40 rounded-full blur-3xl pointer-events-none -z-10" 
      />

      <AnimatePresence mode="wait">
        <div key="login-wrapper" className="min-h-screen flex items-center justify-center p-4">
          <motion.main 
            key="login-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="w-full max-w-[420px] flex flex-col items-center my-auto"
          >
            {/* Campus Pill Badge */}
            <div id="campus-badge" className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-slate-200/90 bg-white/80 backdrop-blur-md shadow-xs">
              <span className="text-[11px] font-bold tracking-[0.25em] text-slate-500 uppercase flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0066FF]" />
                CAMPUS GRIEVANCE PORTAL
              </span>
            </div>

            {/* Title Section */}
            <div id="login-header" className="text-center mt-5 mb-6">
              <h1 className="text-3xl sm:text-[38px] font-black tracking-tight text-slate-950 uppercase leading-none">
                WELCOME
              </h1>
              <h2 className="text-3xl sm:text-[38px] font-black tracking-tight text-[#0066FF] uppercase leading-none mt-1">
                BACK
              </h2>
            </div>

            {/* Login Card */}
            <div id="login-card" className="w-full bg-white rounded-[24px] p-6 sm:p-8 border border-slate-100 shadow-[0_15px_45px_-10px_rgba(0,102,255,0.08),0_4px_20px_-2px_rgba(0,0,0,0.03)] backdrop-blur-sm">
              {error && (
                <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-100 text-red-600 text-sm">
                  {error}
                </div>
              )}

              {/* Google Sign In Button */}
              <button
                id="google-signin-btn"
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isLoading}
                className="w-full py-3.5 px-4 rounded-xl border border-slate-200/90 bg-slate-50/80 hover:bg-slate-100/90 active:scale-[0.99] transition-all flex items-center justify-center gap-3 cursor-pointer group disabled:opacity-60 disabled:cursor-not-allowed shadow-xs"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-slate-400 border-t-[#0066FF] rounded-full animate-spin" />
                ) : (
                  <>
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" id="google-icon">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                    <span className="text-sm font-semibold text-slate-700 group-hover:text-slate-900 transition-colors">
                      Continue with Google
                    </span>
                  </>
                )}
              </button>

              {/* OR Divider */}
              <div id="divider-section" className="flex items-center my-5">
                <div className="flex-1 h-[1px] bg-slate-200/80" />
                <span className="px-3 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  OR
                </span>
                <div className="flex-1 h-[1px] bg-slate-200/80" />
              </div>

              {/* Sign In Form */}
              <form id="signin-form" onSubmit={handleEmailSignIn} className="space-y-4">
                {/* Email Field */}
                <div id="email-field-group">
                  <label htmlFor="email-input" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Campus Email
                  </label>
                  <input
                    id="email-input"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] transition-all"
                  />
                </div>

                {/* Password Field */}
                <div id="password-field-group">
                  <label htmlFor="password-input" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password-input"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      className="w-full px-3.5 py-2.5 pr-10 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] transition-all"
                    />
                    <button
                      id="toggle-password-btn"
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none transition-colors p-1"
                      title={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  id="signin-submit-btn"
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-2 py-3 px-4 rounded-xl bg-[#0066FF] hover:bg-[#0052cc] active:scale-[0.99] text-white font-bold text-sm tracking-wider uppercase shadow-md shadow-blue-500/20 transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  ) : (
                    'SIGN IN'
                  )}
                </button>
              </form>
            </div>

            <p className="text-xs text-slate-400 mt-6 text-center">
              Campus Student & Staff Redressal Security System
            </p>
          </motion.main>
        </div>
      </AnimatePresence>
    </div>
  );
};
