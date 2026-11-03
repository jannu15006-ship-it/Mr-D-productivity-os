import React from 'react';
import { Habit } from '../types';
import { Check, X, Target, Sparkles } from 'lucide-react';

interface TodayFocusModalProps {
  isOpen: boolean;
  onClose: () => void;
  habits: Habit[];
  todayDay: number;
  monthName: string;
  year: number;
  completions: Record<string, boolean>;
  onToggleCell: (habitId: string, day: number, clientX?: number, clientY?: number) => void;
}

export const TodayFocusModal: React.FC<TodayFocusModalProps> = ({
  isOpen,
  onClose,
  habits,
  todayDay,
  monthName,
  year,
  completions,
  onToggleCell,
}) => {
  if (!isOpen) return null;

  const total = habits.length;
  let doneCount = 0;
  habits.forEach((h) => {
    if (completions[`${h.id}_${todayDay}`]) doneCount++;
  });

  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
  const isAllDone = total > 0 && doneCount === total;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full shadow-2xl border border-slate-200 flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-slate-800">
                Today Focus Mode
              </h3>
              <p className="text-xs text-slate-400">
                {monthName} {todayDay}, {year} • ADHD distraction-free checklist
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Banner in Pastel Mint */}
        <div className="my-4 p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-emerald-800">
              Today's Completion Rate
            </span>
            <span className="text-sm font-serif font-black text-emerald-700">
              {doneCount} of {total} ({pct}%)
            </span>
          </div>
          <div className="w-full bg-emerald-200/50 h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-emerald-400 h-full rounded-full transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          {isAllDone && (
            <p className="mt-2 text-xs font-bold text-emerald-700 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" /> All daily habits completed! Brilliant job! 🎉
            </p>
          )}
        </div>

        {/* Habits Checklist */}
        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
          {habits.map((habit) => {
            const isChecked = !!completions[`${habit.id}_${todayDay}`];
            return (
              <div
                key={habit.id}
                onClick={(e) => onToggleCell(habit.id, todayDay, e.clientX, e.clientY)}
                className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between select-none ${
                  isChecked
                    ? 'bg-rose-50/60 border-rose-200'
                    : 'bg-[#FAFBF8] border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{habit.emoji}</span>
                  <div>
                    <h4
                      className={`text-xs font-semibold transition ${
                        isChecked
                          ? 'line-through text-slate-400'
                          : 'text-slate-800'
                      }`}
                    >
                      {habit.title}
                    </h4>
                    <span className="text-[10px] text-slate-400 capitalize">
                      {habit.category}
                    </span>
                  </div>
                </div>

                <div
                  className={`w-7 h-7 rounded-xl flex items-center justify-center transition-all ${
                    isChecked
                      ? 'bg-rose-400 text-white shadow-xs cell-pop'
                      : 'border-2 border-slate-300 bg-white'
                  }`}
                >
                  {isChecked && <Check className="w-4 h-4 stroke-[3]" />}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold rounded-xl bg-slate-900 text-white shadow-2xs transition hover:bg-slate-800"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
