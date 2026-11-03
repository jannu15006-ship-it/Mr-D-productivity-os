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

  const getBadgeStyle = (rank: number) => {
    if (rank === 0) return 'bg-amber-100 text-amber-800 border-amber-200';
    if (rank === 1) return 'bg-rose-100 text-rose-800 border-rose-200';
    if (rank === 2) return 'bg-sky-100 text-sky-800 border-sky-200';
    return 'bg-slate-100 text-slate-600 border-slate-200';
  };

  return (
    <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-2xl bg-rose-50 text-rose-500">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-serif font-bold text-slate-800">
              Top Habits Leaderboard
            </h2>
            <p className="text-[11px] text-slate-400">
              Ranked by your consistency & completion
            </p>
          </div>
        </div>
        <span className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
          <Sparkles className="w-3 h-3" /> MVP
        </span>
      </div>

      {/* List */}
      <div className="flex-1 space-y-2.5 overflow-y-auto pr-1">
        {top10.length === 0 ? (
          <div className="text-center py-10 px-4">
            <p className="text-xs text-slate-400">No habits added yet.</p>
            <p className="text-[11px] text-slate-400 mt-1">Add your first habit below!</p>
          </div>
        ) : (
          top10.map((item, idx) => {
            const barWidth = Math.min(100, Math.max(4, item.percentage));
            return (
              <div
                key={item.habit.id}
                className="group p-2.5 rounded-2xl bg-[#FAFBF8] hover:bg-slate-50 border border-slate-100 transition flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-5 h-5 text-[11px] font-bold rounded-lg border flex items-center justify-center shrink-0 ${getBadgeStyle(idx)}`}
                    >
                      {idx + 1}
                    </span>
                    <span className="text-sm shrink-0">{item.habit.emoji}</span>
                    <span className="text-xs font-semibold text-slate-800 truncate">
                      {item.habit.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] font-serif font-black text-slate-800">
                      {item.percentage.toFixed(1)}%
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      ({item.achievedCount}/{item.goalDays})
                    </span>
                  </div>
                </div>

                {/* Pastel Progress Bar */}
                <div className="w-full bg-slate-200/70 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      idx === 0
                        ? 'bg-amber-400'
                        : idx === 1
                        ? 'bg-rose-400'
                        : idx === 2
                        ? 'bg-sky-400'
                        : 'bg-emerald-400'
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
