import React from 'react';
import { MONTH_NAMES } from '../utils/calendar';
import { ThemeMode } from '../types';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar, 
  Volume2, 
  VolumeX, 
  Sun, 
  Moon, 
  Download, 
  RotateCcw, 
  Target,
  Sparkles
} from 'lucide-react';

interface HeaderProps {
  currentYear: number;
  currentMonth: number;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onMonthChange: (m: number) => void;
  onYearChange: (y: number) => void;
  onJumpToday: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenTodayFocus: () => void;
  onExportCSV: () => void;
  onResetMonth: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentYear,
  currentMonth,
  onPrevMonth,
  onNextMonth,
  onMonthChange,
  onYearChange,
  onJumpToday,
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onOpenTodayFocus,
  onExportCSV,
  onResetMonth,
}) => {
  return (
    <header className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-slate-800">
      {/* Logo & Title */}
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-400 via-teal-300 to-amber-200 dark:from-purple-600 dark:to-indigo-500 flex items-center justify-center shadow-md shadow-emerald-500/10">
          <Sparkles className="w-6 h-6 text-emerald-900 dark:text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-serif font-bold text-slate-800 dark:text-white tracking-tight">
              Streako <span className="text-sm font-sans font-medium px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-purple-900/60 dark:text-purple-300">Mr D OS</span>
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Turn consistency into a game • ADHD-friendly visual progress
          </p>
        </div>
      </div>

      {/* Month Navigation & Controls */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        {/* Month Selector Bar */}
        <div className="flex items-center bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200/90 dark:border-slate-700/80 shadow-sm p-1">
          <button
            onClick={onPrevMonth}
            className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
            title="Previous month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center px-2 gap-1.5">
            <Calendar className="w-4 h-4 text-emerald-600 dark:text-purple-400 hidden sm:block" />
            <select
              value={currentMonth}
              onChange={(e) => onMonthChange(Number(e.target.value))}
              className="bg-transparent font-serif font-bold text-base text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer"
            >
              {MONTH_NAMES.map((name, idx) => (
                <option key={name} value={idx} className="font-sans text-slate-900 bg-white dark:bg-slate-800">
                  {name}
                </option>
              ))}
            </select>

            <select
              value={currentYear}
              onChange={(e) => onYearChange(Number(e.target.value))}
              className="bg-transparent font-sans font-semibold text-xs text-slate-500 dark:text-slate-400 focus:outline-none cursor-pointer"
            >
              {[2024, 2025, 2026, 2027, 2028].map((yr) => (
                <option key={yr} value={yr} className="text-slate-900 bg-white dark:bg-slate-800">
                  {yr}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={onNextMonth}
            className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
            title="Next month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Jump to Today Button */}
        <button
          onClick={onJumpToday}
          className="px-3 py-2 text-xs font-semibold rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition shadow-sm"
        >
          Today
        </button>

        {/* Today Focus Mode (ADHD Friendly) */}
        <button
          onClick={onOpenTodayFocus}
          className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition active:scale-95"
          title="Open distraction-free checklist for today"
        >
          <Target className="w-4 h-4" />
          <span className="hidden sm:inline">Today Focus</span>
        </button>

        {/* Sound Toggle */}
        <button
          onClick={onToggleSound}
          className={`p-2 rounded-2xl border transition shadow-sm ${
            soundEnabled
              ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300'
              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400'
          }`}
          title={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Theme Toggle */}
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition shadow-sm"
          title={theme === 'pastel' ? 'Switch to Dark Cyber OS' : 'Switch to Streako Pastel'}
        >
          {theme === 'pastel' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
        </button>

        {/* Export CSV */}
        <button
          onClick={onExportCSV}
          className="p-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition shadow-sm"
          title="Export spreadsheet to CSV (Excel / Sheets)"
        >
          <Download className="w-4 h-4" />
        </button>

        {/* Reset Month */}
        <button
          onClick={onResetMonth}
          className="p-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-red-600 hover:border-red-200 transition shadow-sm"
          title="Reset this month's checkmarks"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
