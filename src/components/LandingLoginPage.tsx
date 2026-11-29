import React, { useState } from 'react';
import { UserProfile } from '../types';
import { loginWithCredentials, DEFAULT_USER } from '../utils/auth';
import { 
  Sparkles, 
  Lock, 
  Mail, 
  User, 
  ShieldCheck, 
  Check, 
  ArrowRight, 
  Zap, 
  BookHeart, 
  Sprout 
} from 'lucide-react';

interface LandingLoginPageProps {
  onLoginSuccess: (user: UserProfile) => void;
}

export const LandingLoginPage: React.FC<LandingLoginPageProps> = ({ onLoginSuccess }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    const user = loginWithCredentials(email, name);
    onLoginSuccess(user);
  };

  const handleQuickDemo = () => {
    onLoginSuccess(DEFAULT_USER);
  };

  return (
    <div className="min-h-screen bg-[#FAFBF8] flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left Col: Brand & Feature Highlights */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-100 text-rose-800 border border-rose-200 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-rose-500" />
            <span>AI Productivity Operating System</span>
          </div>

          <div>
            <h1 className="text-4xl sm:text-5xl font-serif font-black text-slate-900 tracking-tight leading-tight">
              Turn consistency into your superpower.
            </h1>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Welcome to <strong>Mr D</strong> — a visual, dopamine-fueled habit tracker, virtual garden, and mindful daily diary designed for ADHD minds and ambitious achievers.
            </p>
          </div>

          {/* Value Props */}
          <div className="space-y-3 pt-2 text-xs text-slate-700">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
              <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-slate-800">Pastel Spreadsheet Matrix</p>
                <p className="text-[11px] text-slate-500">Weekly pastel columns with gentle checkmark pops</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
              <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center shrink-0">
                <BookHeart className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-slate-800">Daily Mindful Diary</p>
                <p className="text-[11px] text-slate-500">Structured daily highlights, gratitude, and habit synergy</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Sprout className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-slate-800">Virtual Bonsai Garden</p>
                <p className="text-[11px] text-slate-500">Watch your tree blossom as you check off habits</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500 pt-1">
            <span className="font-bold text-slate-800">Pro Plan: ₹39 / month</span>
            <span>•</span>
            <span>100% Private Local-First Storage</span>
          </div>
        </div>

        {/* Right Col: The Login / Gate Card */}
        <div className="bg-white p-7 sm:p-8 rounded-3xl border border-slate-200 shadow-xl relative">
          <div className="mb-5 text-center">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-tr from-pink-200 via-rose-100 to-indigo-100 flex items-center justify-center text-rose-500 mb-3 shadow-2xs border border-pink-200/80">
              <Sparkles className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-serif font-bold text-slate-800">
              {isSignUp ? 'Create Your Mr D Account' : 'Log In to Access Mr D'}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Enter your credentials to unlock your workspace
            </p>
          </div>

          {/* Toggle Tab */}
          <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-2xl mb-5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setIsSignUp(false)}
              className={`py-2 rounded-xl transition ${
                !isSignUp ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setIsSignUp(true)}
              className={`py-2 rounded-xl transition ${
                isSignUp ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {isSignUp && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    placeholder="e.g. Jahnavi Lalitha"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-300"
                    required={isSignUp}
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-300"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-300"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 rounded-2xl bg-gradient-to-r from-rose-400 via-pink-400 to-indigo-400 hover:from-rose-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-rose-300/30 transition active:scale-98 flex items-center justify-center gap-2"
            >
              <span>{isSignUp ? 'Create Workspace & Enter' : 'Sign In & Enter Mr D'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Access */}
          <div className="mt-5 pt-4 border-t border-slate-100 text-center">
            <button
              onClick={handleQuickDemo}
              className="w-full py-2 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 rounded-xl transition flex items-center justify-center gap-2 border border-slate-200"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Continue as Jahnavi Lalitha (Demo Pro)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
