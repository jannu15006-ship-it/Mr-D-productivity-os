import React from 'react';
import { Habit } from '../types';
import { Award, Sparkles } from 'lucide-react';

interface RankedHabit {
  habit: Habit;
  achievedCount: number;
  goalDays: number;
  percentage: number;
}

interface TopHabitsCardProps {
  rankedHabits: RankedHabit[];
}

export const TopHabitsCard: React.FC<TopHabitsCardProps> = ({ rankedHabits }) => {
  const top10 = rankedHabits.slice(0, 10);

  // Gradient accents for top 3
  const getBadgeStyle = (rank: number) => {
    if (rank === 0) return 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-900/50 dark:text-amber-300';
    if (rank === 1) return 'bg-slate-200 text-slate-700 border-slate-300 dark:bg-slate-700 dark:text-slate-200';
    if (rank === 2) return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400';
    return 'bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400';
  };

  return (
    <div className="bg-white/85 dark:bg-slate-800/85 backdrop-blur-sm p-5 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 shadow-subtle flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-serif font-bold text-slate-800 dark:text-white">
              Top Habits Leaderboard
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Ranked by consistency & completion rate
            </p>
          </div>
        </div>
        <span className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 dark:bg-purple-950/50 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
          <Sparkles className="w-3 h-3" /> MVP
        </span>
      </div>

      {/* List */}
      <div className="flex-1 space-y-2.5 overflow-y-auto pr-1">
        {top10.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-6">No habits tracked yet.</p>
        ) : (
          top10.map((item, idx) => {
            const barWidth = Math.min(100, Math.max(5, item.percentage));
            return (
              <div
                key={item.habit.id}
                className="group p-2.5 rounded-2xl bg-slate-50/70 dark:bg-slate-900/40 hover:bg-slate-100/80 dark:hover:bg-slate-700/50 border border-slate-100 dark:border-slate-800 transition flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-5 h-5 text-[11px] font-bold rounded-lg border flex items-center justify-center shrink-0 ${getBadgeStyle(idx)}`}
                    >
                      {idx + 1}
                    </span>
                    <span className="text-sm shrink-0">{item.habit.emoji}</span>
                    <span className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      {item.habit.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] font-serif font-black text-slate-800 dark:text-white">
                      {item.percentage.toFixed(1)}%
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      ({item.achievedCount}/{item.goalDays})
                    </span>
                  </div>
                </div>

                {/* Mini Visual Progress Bar */}
                <div className="w-full bg-slate-200/80 dark:bg-slate-700/80 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      idx === 0
                        ? 'bg-gradient-to-r from-amber-400 to-rose-400'
                        : idx === 1
                        ? 'bg-gradient-to-r from-teal-400 to-emerald-400'
                        : 'bg-gradient-to-r from-indigo-400 to-purple-400'
                    }`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
