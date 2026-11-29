import React, { useState } from 'react';
import { MONTH_NAMES } from '../utils/calendar';
import { UserProfile } from '../types';
import { usePWAInstall } from './InstallPrompt';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar, 
  Volume2, 
  VolumeX, 
  Download, 
  RotateCcw, 
  Target,
  Sparkles,
  User,
  LogOut,
  Zap,
  Smartphone,
  Share,
  PlusSquare,
  X
} from 'lucide-react';

interface HeaderProps {
  currentYear: number;
  currentMonth: number;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onMonthChange: (m: number) => void;
  onYearChange: (y: number) => void;
  onJumpToday: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenTodayFocus: () => void;
  onExportCSV: () => void;
  onResetMonth: () => void;
  currentUser: UserProfile;
  onOpenAuth: () => void;
  onOpenPricing: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentYear,
  currentMonth,
  onPrevMonth,
  onNextMonth,
  onMonthChange,
  onYearChange,
  onJumpToday,
  soundEnabled,
  onToggleSound,
  onOpenTodayFocus,
  onExportCSV,
  onResetMonth,
  currentUser,
  onOpenAuth,
  onOpenPricing,
  onLogout,
}) => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { canInstall, isIOS, promptInstall, hasNativePrompt } = usePWAInstall();
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [showDesktopGuide, setShowDesktopGuide] = useState(false);

  const handleInstallClick = async () => {
    if (isIOS) {
      setShowIosGuide(true);
    } else if (hasNativePrompt) {
      await promptInstall();
    } else {
      setShowDesktopGuide(true);
    }
  };

  return (
    <header className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b border-slate-200/80">
      {/* 1. App Logo & Brand: STRICTLY Mr D */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-200 via-rose-100 to-indigo-100 flex items-center justify-center shadow-xs border border-pink-200/80">
          <Sparkles className="w-6 h-6 text-rose-500" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-serif font-black text-slate-800 tracking-tight">
              Mr D
            </h1>
            <span className="text-[11px] font-sans font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-200">
              Productivity OS
            </span>
            {currentUser.isPro ? (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 flex items-center gap-1">
                <Zap className="w-3 h-3 fill-amber-500 text-amber-500" /> Pro (₹39/mo)
              </span>
            ) : (
              <button
                onClick={onOpenPricing}
                className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 hover:bg-emerald-200 transition"
              >
                Upgrade ₹39/mo
              </button>
            )}
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Turn consistency into a game • Pastel gamified habit OS
          </p>
        </div>
      </div>

      {/* 2. Controls & Month Navigation & User Profile */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        {/* Month Selector Bar */}
        <div className="flex items-center bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-1">
          <button
            onClick={onPrevMonth}
            className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-600 transition"
            title="Previous month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center px-2 gap-1.5">
            <Calendar className="w-4 h-4 text-rose-400 hidden sm:block" />
            <select
              value={currentMonth}
              onChange={(e) => onMonthChange(Number(e.target.value))}
              className="bg-transparent font-serif font-bold text-base text-slate-800 focus:outline-none cursor-pointer"
            >
              {MONTH_NAMES.map((name, idx) => (
                <option key={name} value={idx} className="font-sans text-slate-900 bg-white">
                  {name}
                </option>
              ))}
            </select>

            <select
              value={currentYear}
              onChange={(e) => onYearChange(Number(e.target.value))}
              className="bg-transparent font-sans font-semibold text-xs text-slate-500 focus:outline-none cursor-pointer"
            >
              {[2024, 2025, 2026, 2027, 2028].map((yr) => (
                <option key={yr} value={yr} className="text-slate-900 bg-white">
                  {yr}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={onNextMonth}
            className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-600 transition"
            title="Next month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Jump to Today Button */}
        <button
          onClick={onJumpToday}
          className="px-3 py-2 text-xs font-semibold rounded-2xl bg-white border border-slate-200/90 text-slate-700 hover:bg-slate-50 transition shadow-2xs"
        >
          Today
        </button>

        {/* ADHD Today Focus Mode Button */}
        <button
          onClick={onOpenTodayFocus}
          className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-2xl bg-rose-400 hover:bg-rose-500 text-white shadow-xs transition active:scale-95"
          title="Open distraction-free checklist for today"
        >
          <Target className="w-4 h-4" />
          <span className="hidden sm:inline">Today Focus</span>
        </button>

        {/* PWA Install App Button (Visible when installable) */}
        {canInstall && (
          <button
            onClick={handleInstallClick}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white shadow-xs transition active:scale-95"
            title="Install Mr D as an app on your phone or PC"
          >
            <Download className="w-4 h-4" />
            <span>Install App</span>
          </button>
        )}

        {/* Sound Toggle */}
        <button
          onClick={onToggleSound}
          className={`p-2 rounded-2xl border transition shadow-2xs ${
            soundEnabled
              ? 'bg-amber-50 border-amber-200 text-amber-700'
              : 'bg-white border-slate-200 text-slate-400'
          }`}
          title={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Export CSV */}
        <button
          onClick={onExportCSV}
          className="p-2 rounded-2xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition shadow-2xs"
          title="Export spreadsheet to CSV (Excel / Sheets)"
        >
          <Download className="w-4 h-4" />
        </button>

        {/* Reset Month */}
        <button
          onClick={onResetMonth}
          className="p-2 rounded-2xl bg-white border border-slate-200 text-slate-400 hover:text-red-600 hover:border-red-200 transition shadow-2xs"
          title="Reset this month's checkmarks"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        {/* User Profile Pill & Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-2xl bg-white border border-slate-200/90 hover:border-rose-300 transition shadow-2xs"
          >
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-7 h-7 rounded-xl object-cover bg-rose-100"
            />
            <span className="text-xs font-semibold text-slate-800 max-w-[100px] truncate hidden sm:inline">
              {currentUser.name}
            </span>
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-slate-200/90 shadow-xl p-2 z-50 animate-fadeIn text-xs">
              <div className="p-2.5 border-b border-slate-100 mb-1">
                <p className="font-bold text-slate-900 truncate">{currentUser.name}</p>
                <p className="text-[11px] text-slate-400 truncate">{currentUser.email}</p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    currentUser.isPro 
                      ? 'bg-amber-100 text-amber-800' 
                      : 'bg-slate-100 text-slate-600'
                  }`}>
                    {currentUser.isPro ? 'Pro Plan (₹39/mo)' : 'Free Trial'}
                  </span>
                </div>
              </div>

              {!currentUser.isPro && (
                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    onOpenPricing();
                  }}
                  className="w-full text-left p-2 rounded-xl text-rose-700 bg-rose-50 hover:bg-rose-100 font-semibold mb-1 flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-rose-500" />
                  <span>Upgrade to Pro (₹39/mo)</span>
                </button>
              )}

              <button
                onClick={() => {
                  setShowUserMenu(false);
                  onOpenAuth();
                }}
                className="w-full text-left p-2 rounded-xl text-slate-700 hover:bg-slate-50 font-medium flex items-center gap-2"
              >
                <User className="w-4 h-4 text-slate-400" />
                <span>Switch / Manage Account</span>
              </button>

              <button
                onClick={() => {
                  setShowUserMenu(false);
                  onLogout();
                }}
                className="w-full text-left p-2 rounded-xl text-red-600 hover:bg-red-50 font-medium flex items-center gap-2"
              >
                <LogOut className="w-4 h-4 text-red-400" />
                <span>Log Out</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* iOS Safari Guide Modal */}
      {showIosGuide && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-rose-100 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-rose-500" />
                <h3 className="font-serif font-black text-lg text-slate-800">Install on iPhone / iPad</h3>
              </div>
              <button
                onClick={() => setShowIosGuide(false)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              Apple Safari lets you install Mr D directly to your home screen in 3 quick taps:
            </p>
            <ol className="space-y-3 text-xs text-slate-700 mb-6">
              <li className="flex items-start gap-2.5 bg-rose-50/60 p-2.5 rounded-xl border border-rose-100">
                <div className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0 font-bold text-[11px]">1</div>
                <div>Tap the <span className="font-bold inline-flex items-center gap-1 text-slate-900"><Share className="w-3.5 h-3.5 inline text-blue-500" /> Share</span> icon at the bottom of Safari.</div>
              </li>
              <li className="flex items-start gap-2.5 bg-rose-50/60 p-2.5 rounded-xl border border-rose-100">
                <div className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0 font-bold text-[11px]">2</div>
                <div>Scroll down and select <span className="font-bold inline-flex items-center gap-1 text-slate-900"><PlusSquare className="w-3.5 h-3.5 inline text-slate-800" /> Add to Home Screen</span>.</div>
              </li>
              <li className="flex items-start gap-2.5 bg-rose-50/60 p-2.5 rounded-xl border border-rose-100">
                <div className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0 font-bold text-[11px]">3</div>
                <div>Tap <span className="font-bold text-slate-900">Add</span> in the top right. Mr D will launch like a native app!</div>
              </li>
            </ol>
            <button
              onClick={() => setShowIosGuide(false)}
              className="w-full py-2.5 rounded-xl bg-rose-500 text-white font-bold text-sm shadow-xs hover:bg-rose-600 transition"
            >
              Got it!
            </button>
          </div>
        </div>
      )}

      {/* Desktop / Chrome Guide Modal */}
      {showDesktopGuide && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-rose-100 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Download className="w-5 h-5 text-rose-500" />
                <h3 className="font-serif font-black text-lg text-slate-800">Install Mr D App</h3>
              </div>
              <button
                onClick={() => setShowDesktopGuide(false)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-xs text-slate-600 mb-6">
              <p>Install Mr D directly on your device:</p>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-slate-700 space-y-2">
                <div>• Look for the <strong>Install</strong> icon in the address bar (top right).</div>
                <div>• Or click the browser menu (⋮) and choose <strong>"Install Mr D"</strong> / <strong>"Add to Home Screen"</strong>.</div>
              </div>
            </div>
            <button
              onClick={() => setShowDesktopGuide(false)}
              className="w-full py-2.5 rounded-xl bg-slate-800 text-white font-bold text-sm shadow-xs hover:bg-slate-900 transition"
            >
              Understood
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
