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
  // XP progress inside current level (each level requires 500 XP)
  const currentLevelXP = stats.xp % 500;
  const levelProgressPct = Math.min(100, Math.round((currentLevelXP / 500) * 100));

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6">
      {/* 1. Daily Progress Rate */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-4 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 shadow-subtle hover:shadow-md transition">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Daily Progress
          </span>
          <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-serif font-black text-slate-900 dark:text-white">
            {completionPercentage.toFixed(1)}%
          </span>
          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
            Active
          </span>
        </div>
        <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full mt-3 overflow-hidden">
          <div
            className="bg-gradient-to-r from-emerald-400 to-teal-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, completionPercentage)}%` }}
          />
        </div>
      </div>

      {/* 2. Habits Completed */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-4 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 shadow-subtle hover:shadow-md transition">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Habits Done
          </span>
          <div className="w-8 h-8 rounded-full bg-sky-100 dark:bg-sky-950/50 flex items-center justify-center text-sky-600 dark:text-sky-400">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-serif font-black text-slate-900 dark:text-white">
            {totalCompleted}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            / {totalPossible} checks
          </span>
        </div>
        <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full mt-3 overflow-hidden">
          <div
            className="bg-gradient-to-r from-sky-400 to-indigo-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${totalPossible > 0 ? (totalCompleted / totalPossible) * 100 : 0}%` }}
          />
        </div>
      </div>

      {/* 3. Consistency Streak */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-4 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 shadow-subtle hover:shadow-md transition">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Current Streak
          </span>
          <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-950/50 flex items-center justify-center text-amber-500 dark:text-amber-400">
            <Flame className="w-4 h-4 fill-amber-400" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-serif font-black text-slate-900 dark:text-white">
            {stats.currentStreak}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            days (Best: {stats.bestStreak})
          </span>
        </div>
        <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full mt-3 overflow-hidden">
          <div
            className="bg-gradient-to-r from-amber-400 to-rose-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, (stats.currentStreak / Math.max(1, stats.bestStreak)) * 100)}%` }}
          />
        </div>
      </div>

      {/* 4. RPG Gamification: Level & XP */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-4 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 shadow-subtle hover:shadow-md transition">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Consistency Level
          </span>
          <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-950/50 flex items-center justify-center text-purple-600 dark:text-purple-400">
            <Trophy className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-serif font-black text-slate-900 dark:text-white">
            Level {stats.level}
          </span>
          <span className="text-xs text-purple-600 dark:text-purple-400 font-semibold">
            {stats.xp} XP
          </span>
        </div>
        <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full mt-3 overflow-hidden">
          <div
            className="bg-gradient-to-r from-purple-400 to-pink-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${levelProgressPct}%` }}
          />
        </div>
      </div>
    </div>
  );
};
