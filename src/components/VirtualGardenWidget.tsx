import React from 'react';
import { Sprout, Sparkles, Heart } from 'lucide-react';

interface VirtualGardenWidgetProps {
  completionPercentage: number;
  totalCompleted: number;
}

export const VirtualGardenWidget: React.FC<VirtualGardenWidgetProps> = ({
  completionPercentage,
  totalCompleted,
}) => {
  let stageName = '';
  let plantEmoji = '🌱';
  let stageDesc = '';
  let accentBg = 'bg-emerald-50 border-emerald-100';
  let badgeText = 'text-emerald-700 bg-emerald-100';

  if (completionPercentage >= 75) {
    stageName = 'Golden Bonsai Bloom';
    plantEmoji = '🌳';
    stageDesc = 'Your garden is in majestic full bloom! Peak flow state achieved.';
    accentBg = 'bg-amber-50/70 border-amber-200';
    badgeText = 'text-amber-800 bg-amber-100';
  } else if (completionPercentage >= 50) {
    stageName = 'Pink Blossom Phase';
    plantEmoji = '🌸';
    stageDesc = 'Buds are opening! Your consistency is blossoming beautifully.';
    accentBg = 'bg-rose-50/70 border-rose-200';
    badgeText = 'text-rose-800 bg-rose-100';
  } else if (completionPercentage >= 25) {
    stageName = 'Healthy Leafy Sprout';
    plantEmoji = '🌿';
    stageDesc = 'Leaves are flourishing! Every checkmark feeds your growth.';
    accentBg = 'bg-emerald-50/70 border-emerald-200';
    badgeText = 'text-emerald-800 bg-emerald-100';
  } else {
    stageName = 'Little Seedling Sprout';
    plantEmoji = '🌱';
    stageDesc = 'Water your seedling today by checking off your daily habits.';
    accentBg = 'bg-sky-50/70 border-sky-200';
    badgeText = 'text-sky-800 bg-sky-100';
  }

  return (
    <div className={`p-4 rounded-3xl border ${accentBg} shadow-2xs transition-all flex items-center justify-between gap-4 mb-6`}>
      <div className="flex items-center gap-3.5">
        <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-2xl shadow-xs border border-slate-100">
          <span className="animate-bounce" style={{ animationDuration: '3s' }}>
            {plantEmoji}
          </span>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-sm text-slate-800">
              Consistency Garden: {stageName}
            </h3>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badgeText}`}>
              Stage {completionPercentage >= 75 ? 4 : completionPercentage >= 50 ? 3 : completionPercentage >= 25 ? 2 : 1} of 4
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            {stageDesc}
          </p>
        </div>
      </div>

      <div className="hidden sm:flex items-center gap-2 shrink-0">
        <div className="text-right">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Growth Meter</span>
          <span className="font-serif font-black text-sm text-slate-800">{totalCompleted} checks</span>
        </div>
        <div className="w-16 bg-white h-2 rounded-full overflow-hidden border border-slate-200/80">
          <div
            className="bg-emerald-400 h-full rounded-full transition-all duration-700"
            style={{ width: `${Math.min(100, completionPercentage)}%` }}
          />
        </div>
      </div>
    </div>
  );
};
