import React from 'react';
import { Habit } from '../types';
import { BrainCircuit, Lightbulb, Zap } from 'lucide-react';

interface AiCoachWidgetProps {
  completionPercentage: number;
  habits: Habit[];
  rankedHabits: { habit: Habit; percentage: number; achievedCount: number }[];
}

export const AiCoachWidget: React.FC<AiCoachWidgetProps> = ({
  completionPercentage,
  rankedHabits,
}) => {
  // Generate intelligent behavioral insight
  const topHabit = rankedHabits[0];
  const lowestHabit = rankedHabits[rankedHabits.length - 1];

  let insightHeadline = '';
  let insightBody = '';

  if (completionPercentage >= 75) {
    insightHeadline = '🔥 Incredible Momentum & Flow State';
    insightBody = `You are performing in the top 5% consistency bracket! Your strongest habit is "${topHabit?.habit.title}" (${topHabit?.percentage.toFixed(0)}%). Keep pacing yourself with rest so you avoid burnout.`;
  } else if (completionPercentage >= 50) {
    insightHeadline = '⚡ Healthy Consistency Pace';
    insightBody = `Solid steady progress! You're currently crushing "${topHabit?.habit.title}". To boost your lowest habit ("${lowestHabit?.habit.title}"), try Habit Stacking: attach it directly after your morning routine.`;
  } else {
    insightHeadline = '🌱 Gentle Focus & Momentum Building';
    insightBody = `Consistency is a game of small wins, not perfection. Focus on just 2 anchor habits today to get your streak back on track!`;
  }

  return (
    <div className="bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-indigo-500/10 dark:from-purple-950/40 dark:to-indigo-950/40 p-5 rounded-3xl border border-emerald-200/60 dark:border-purple-800/60 shadow-subtle mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div className="flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-white dark:bg-purple-600 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
          <BrainCircuit className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-sm text-slate-900 dark:text-white">
              Mr D AI Coach: {insightHeadline}
            </h3>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-purple-900/60 dark:text-purple-300">
              ADHD Insight
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 max-w-3xl leading-relaxed">
            {insightBody}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-2xs">
          <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
          <span>Velocity: +15 XP / check</span>
        </div>
      </div>
    </div>
  );
};
