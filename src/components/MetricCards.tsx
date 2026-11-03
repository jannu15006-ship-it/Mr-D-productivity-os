import React from 'react';
import { UserStats } from '../types';
import { Flame, CheckCircle2, TrendingUp, Trophy } from 'lucide-react';

interface MetricCardsProps {
  completionPercentage: number;
  totalCompleted: number;
  totalPossible: number;
  stats: UserStats;
}

export const MetricCards: React.FC<MetricCardsProps> = ({
  completionPercentage,
  totalCompleted,
  totalPossible,
  stats,
}) => {
  const currentLevelXP = stats.xp % 500;
  const levelProgressPct = Math.min(100, Math.round((currentLevelXP / 500) * 100));

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4 mb-6">
      {/* 1. Daily Progress Rate (Pastel Mint) */}
      <div className="bg-white p-4 rounded-3xl border border-emerald-100 shadow-2xs hover:shadow-xs transition">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Monthly Progress
          </span>
          <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-serif font-black text-slate-800">
            {completionPercentage.toFixed(1)}%
          </span>
          <span className="text-[11px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">
            Active
          </span>
        </div>
        <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
          <div
            className="bg-emerald-400 h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, completionPercentage)}%` }}
          />
        </div>
      </div>

      {/* 2. Habits Completed (Pastel Sky) */}
      <div className="bg-white p-4 rounded-3xl border border-sky-100 shadow-2xs hover:shadow-xs transition">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Habits Done
          </span>
          <div className="w-8 h-8 rounded-full bg-sky-50 flex items-center justify-center text-sky-600">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-serif font-black text-slate-800">
            {totalCompleted}
          </span>
          <span className="text-xs text-slate-400 font-medium">
            / {totalPossible} checks
          </span>
        </div>
        <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
          <div
            className="bg-sky-400 h-full rounded-full transition-all duration-500"
            style={{ width: `${totalPossible > 0 ? (totalCompleted / totalPossible) * 100 : 0}%` }}
          />
        </div>
      </div>

      {/* 3. Consistency Streak (Pastel Amber) */}
      <div className="bg-white p-4 rounded-3xl border border-amber-100 shadow-2xs hover:shadow-xs transition">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Current Streak
          </span>
          <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center text-amber-500">
            <Flame className="w-4 h-4 fill-amber-400" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-serif font-black text-slate-800">
            {stats.currentStreak}
          </span>
          <span className="text-xs text-slate-400 font-medium">
            days (Best: {stats.bestStreak})
          </span>
        </div>
        <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
          <div
            className="bg-amber-400 h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, (stats.currentStreak / Math.max(1, stats.bestStreak || 1)) * 100)}%` }}
          />
        </div>
      </div>

      {/* 4. Level & XP (Pastel Rose / Lavender) */}
      <div className="bg-white p-4 rounded-3xl border border-rose-100 shadow-2xs hover:shadow-xs transition">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Consistency Level
          </span>
          <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center text-rose-500">
            <Trophy className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-serif font-black text-slate-800">
            Level {stats.level}
          </span>
          <span className="text-[11px] text-rose-700 font-semibold bg-rose-50 px-2 py-0.5 rounded-full">
            {stats.xp} XP
          </span>
        </div>
        <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
          <div
            className="bg-rose-400 h-full rounded-full transition-all duration-500"
            style={{ width: `${levelProgressPct}%` }}
          />
        </div>
      </div>
    </div>
  );
};
