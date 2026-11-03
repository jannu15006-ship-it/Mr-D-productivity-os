import React from 'react';
import { Habit } from '../types';
import { BrainCircuit, Zap } from 'lucide-react';

interface AiCoachWidgetProps {
  completionPercentage: number;
  habits: Habit[];
  rankedHabits: { habit: Habit; percentage: number; achievedCount: number }[];
}

export const AiCoachWidget: React.FC<AiCoachWidgetProps> = ({
  completionPercentage,
  rankedHabits,
}) => {
  const topHabit = rankedHabits[0];
  const lowestHabit = rankedHabits[rankedHabits.length - 1];

  let insightHeadline = '';
  let insightBody = '';

  if (completionPercentage === 0) {
    insightHeadline = '🌱 Fresh Slate: Ready to Build Momentum';
    insightBody = `Welcome to your fresh month! Start small today with just 2 anchor habits to ignite your dopamine streak. Consistency is a game of daily micro-wins.`;
  } else if (completionPercentage >= 75) {
    insightHeadline = '🔥 Incredible Momentum & Flow State';
    insightBody = `You're tracking in the top 5% consistency bracket! Strongest habit is "${topHabit?.habit.title}" (${topHabit?.percentage.toFixed(0)}%). Remember to pace yourself with rest to sustain this flow.`;
  } else if (completionPercentage >= 40) {
    insightHeadline = '⚡ Healthy Consistency Velocity';
    insightBody = `Great steady rhythm! You are building reliable consistency with "${topHabit?.habit.title}". To level up "${lowestHabit?.habit.title}", try habit stacking: link it directly after your morning coffee or routine.`;
  } else {
    insightHeadline = '🌱 Gentle Habit Stacking';
    insightBody = `Consistency over perfection. Don't worry about missed days — check off just 1 habit today to keep the fire alive!`;
  }

  return (
    <div className="bg-gradient-to-r from-rose-50/70 via-pink-50/50 to-indigo-50/60 p-4 sm:p-5 rounded-3xl border border-rose-100/90 shadow-2xs mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div className="flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-2xl bg-rose-400 text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
          <BrainCircuit className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-sm text-slate-800">
              Mr D AI Coach: {insightHeadline}
            </h3>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-200">
              ADHD Insight
            </span>
          </div>
          <p className="text-xs text-slate-600 mt-1 max-w-3xl leading-relaxed">
            {insightBody}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 border border-slate-200/80 text-xs font-semibold text-slate-700 shadow-2xs">
          <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
          <span>Velocity: +15 XP / check</span>
        </div>
      </div>
    </div>
  );
};
