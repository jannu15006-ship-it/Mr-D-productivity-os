import React from 'react';
import { Habit, UserStats } from '../types';
import { X, Download, Sparkles, Flame, Trophy, Share2 } from 'lucide-react';

interface StoryCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  monthName: string;
  year: number;
  completionPercentage: number;
  totalCompleted: number;
  stats: UserStats;
  topHabits: Habit[];
  userName: string;
}

export const StoryCardModal: React.FC<StoryCardModalProps> = ({
  isOpen,
  onClose,
  monthName,
  year,
  completionPercentage,
  totalCompleted,
  stats,
  topHabits,
  userName,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-slate-200 relative flex flex-col items-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-1.5 text-xs font-bold text-rose-600 mb-3">
          <Sparkles className="w-4 h-4" />
          <span>Aesthetic Story Card (9:16)</span>
        </div>

        {/* The 9:16 Instagram Story Preview Card */}
        <div
          id="mrd-story-card"
          className="w-full rounded-3xl p-6 bg-gradient-to-b from-[#FFF5F7] via-[#F8F9FA] to-[#EEF2FF] border border-rose-200 shadow-md flex flex-col items-center text-center relative overflow-hidden"
          style={{ minHeight: '420px' }}
        >
          {/* Subtle Pastel Circles */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-pink-200/50 rounded-full blur-xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-indigo-200/50 rounded-full blur-xl pointer-events-none" />

          {/* Header */}
          <div className="w-9 h-9 rounded-2xl bg-white border border-rose-200 flex items-center justify-center text-rose-500 shadow-2xs mb-2">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-bold text-rose-800 tracking-wider uppercase">
            Mr D • Consistency OS
          </span>
          <h3 className="font-serif font-black text-xl text-slate-900 mt-0.5">
            {monthName} {year}
          </h3>
          <p className="text-[10px] text-slate-500">Curated by {userName}</p>

          {/* Large Circle Gauge */}
          <div className="my-5 relative w-28 h-28 flex items-center justify-center">
            <svg className="w-28 h-28 -rotate-90">
              <circle
                cx="56"
                cy="56"
                r="46"
                stroke="rgba(0,0,0,0.06)"
                strokeWidth="8"
                fill="transparent"
              />
              <circle
                cx="56"
                cy="56"
                r="46"
                stroke="#F472B6"
                strokeWidth="8"
                strokeDasharray={2 * Math.PI * 46}
                strokeDashoffset={(2 * Math.PI * 46) * (1 - completionPercentage / 100)}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="font-serif font-black text-2xl text-slate-900">
                {completionPercentage.toFixed(0)}%
              </span>
              <span className="text-[10px] text-slate-400 font-medium">Completed</span>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 gap-2 w-full mb-4">
            <div className="bg-white/80 p-2.5 rounded-2xl border border-rose-100 shadow-2xs">
              <div className="flex items-center justify-center gap-1 text-amber-500 mb-0.5">
                <Flame className="w-3.5 h-3.5 fill-amber-400" />
                <span className="font-bold text-xs text-slate-800">{stats.currentStreak} Days</span>
              </div>
              <span className="text-[9px] text-slate-400 font-medium">Active Streak</span>
            </div>

            <div className="bg-white/80 p-2.5 rounded-2xl border border-indigo-100 shadow-2xs">
              <div className="flex items-center justify-center gap-1 text-indigo-500 mb-0.5">
                <Trophy className="w-3.5 h-3.5" />
                <span className="font-bold text-xs text-slate-800">Level {stats.level}</span>
              </div>
              <span className="text-[9px] text-slate-400 font-medium">Habit Rank</span>
            </div>
          </div>

          {/* Top 3 Habits */}
          <div className="w-full space-y-1 mb-4 text-left">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block text-center mb-1">
              Top Routines
            </span>
            {topHabits.slice(0, 3).map((h, i) => (
              <div key={h.id} className="flex items-center gap-2 p-1.5 rounded-xl bg-white/70 border border-slate-100 text-[11px] text-slate-700">
                <span>{h.emoji}</span>
                <span className="font-medium truncate flex-1">{h.title}</span>
                <span className="text-[10px] font-bold text-rose-600">#{i + 1}</span>
              </div>
            ))}
          </div>

          {/* Footer watermark */}
          <div className="mt-auto pt-2 border-t border-slate-200/60 w-full text-center">
            <span className="text-[9px] font-bold text-slate-500">
              Tracked on Mr D • Join for ₹20/mo
            </span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => {
            alert('Screenshot or save this card to post to your Instagram Story / WhatsApp Status!');
          }}
          className="w-full mt-4 py-2.5 rounded-2xl bg-gradient-to-r from-rose-400 to-indigo-400 text-white font-bold text-xs shadow-xs transition flex items-center justify-center gap-2"
        >
          <Share2 className="w-4 h-4" />
          <span>Share to Instagram Story</span>
        </button>
      </div>
    </div>
  );
};
