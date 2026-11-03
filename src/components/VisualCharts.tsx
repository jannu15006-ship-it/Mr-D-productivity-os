import React from 'react';
import { WeekMeta } from '../types';

interface VisualChartsProps {
  daysInMonth: number;
  dailyRates: number[]; // Index 0 = Day 1 rate (0 to 100)
  weekMetas: WeekMeta[];
  weeklyRates: number[]; // Completion rate for each week (0 to 100)
  weeklyCounts: { completed: number; total: number }[];
}

export const VisualCharts: React.FC<VisualChartsProps> = ({
  daysInMonth,
  dailyRates,
  weekMetas,
  weeklyRates,
  weeklyCounts,
}) => {
  // Generate smooth SVG Area / Wave path for the monthly trajectory
  const svgWidth = 600;
  const svgHeight = 90;
  const paddingX = 12;
  const paddingY = 8;
  const usableWidth = svgWidth - paddingX * 2;
  const usableHeight = svgHeight - paddingY * 2;

  // Build points
  const points = dailyRates.map((rate, idx) => {
    const x = paddingX + (idx / Math.max(1, daysInMonth - 1)) * usableWidth;
    const y = svgHeight - paddingY - (rate / 100) * usableHeight;
    return { x, y, rate, day: idx + 1 };
  });

  const linePath = points.reduce((acc, pt, i) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    // Smooth bezier curve
    const prev = points[i - 1];
    const cpX = (prev.x + pt.x) / 2;
    return `${acc} C ${cpX} ${prev.y}, ${cpX} ${pt.y}, ${pt.x} ${pt.y}`;
  }, '');

  const areaPath = `${linePath} L ${points[points.length - 1]?.x || usableWidth} ${svgHeight} L ${points[0]?.x || 0} ${svgHeight} Z`;

  return (
    <div className="bg-white/85 dark:bg-slate-800/85 backdrop-blur-sm p-5 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 shadow-subtle mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-serif font-bold text-slate-800 dark:text-white">
            Consistency Trajectory & Weekly Velocity
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Visual momentum wave and weekly completion gauges
          </p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
          Monthly Flow
        </span>
      </div>

      {/* Top: Smooth Continuous Wave Area Chart */}
      <div className="relative mb-6 bg-slate-50/70 dark:bg-slate-900/40 rounded-2xl p-2 border border-slate-100 dark:border-slate-800/80 overflow-hidden">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-20 overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="waveGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#818CF8" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="waveStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>

          {/* Background grid lines */}
          <line x1={paddingX} y1={svgHeight * 0.25} x2={svgWidth - paddingX} y2={svgHeight * 0.25} stroke="#E2E8F0" strokeDasharray="3 3" opacity="0.4" />
          <line x1={paddingX} y1={svgHeight * 0.5} x2={svgWidth - paddingX} y2={svgHeight * 0.5} stroke="#E2E8F0" strokeDasharray="3 3" opacity="0.4" />
          <line x1={paddingX} y1={svgHeight * 0.75} x2={svgWidth - paddingX} y2={svgHeight * 0.75} stroke="#E2E8F0" strokeDasharray="3 3" opacity="0.4" />

          {/* Area Fill */}
          <path d={areaPath} fill="url(#waveGradient)" />

          {/* Smooth Stroke Line */}
          <path
            d={linePath}
            fill="none"
            stroke="url(#waveStroke)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Data Points */}
          {points.map((pt) => (
            <circle
              key={pt.day}
              cx={pt.x}
              cy={pt.y}
              r={pt.rate > 80 ? 3.5 : 2}
              className="fill-white dark:fill-slate-900 stroke-indigo-500 transition-all hover:scale-150"
              strokeWidth="2"
            />
          ))}
        </svg>

        {/* Day numbers labels along bottom */}
        <div className="flex justify-between px-2 pt-1 text-[10px] text-slate-400 font-medium">
          <span>Day 1</span>
          <span>Day 7</span>
          <span>Day 14</span>
          <span>Day 21</span>
          <span>Day {daysInMonth}</span>
        </div>
      </div>

      {/* Middle & Bottom: Weekly Bar Columns with Circular Progress Gauges */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {weekMetas.map((week, idx) => {
          const rate = weeklyRates[idx] || 0;
          const count = weeklyCounts[idx] || { completed: 0, total: 0 };
          const radius = 22;
          const circumference = 2 * Math.PI * radius;
          const strokeDashoffset = circumference - (rate / 100) * circumference;

          return (
            <div
              key={week.weekNum}
              className="rounded-2xl p-3 border transition-all hover:scale-[1.02] flex flex-col items-center justify-between"
              style={{
                backgroundColor: week.bgHex,
                borderColor: week.borderHex,
              }}
            >
              {/* Week Title & Day range */}
              <div className="w-full text-center mb-2">
                <span
                  className="inline-block text-[11px] font-bold px-2 py-0.5 rounded-full mb-1"
                  style={{
                    backgroundColor: week.badgeHex,
                    color: '#1E293B',
                  }}
                >
                  {week.label}
                </span>
                <p className="text-[10px] text-slate-600 font-medium">
                  Days {week.days[0]}–{week.days[week.days.length - 1]}
                </p>
              </div>

              {/* Weekly Mini Bars Chart for each day */}
              <div className="flex items-end justify-center gap-1 h-14 w-full px-1 my-1">
                {week.days.map((d) => {
                  const dayRate = dailyRates[d - 1] || 0;
                  const barHeight = Math.max(8, (dayRate / 100) * 100);
                  return (
                    <div
                      key={d}
                      className="flex-1 flex flex-col items-center group relative cursor-pointer"
                    >
                      <div
                        className="w-full rounded-t-sm transition-all duration-300"
                        style={{
                          height: `${barHeight}%`,
                          backgroundColor: week.accentHex,
                          opacity: dayRate > 0 ? 0.85 : 0.25,
                        }}
                      />
                      {/* Tooltip on hover */}
                      <span className="absolute -top-7 hidden group-hover:block bg-slate-900 text-white text-[9px] px-1.5 py-0.5 rounded shadow z-10 whitespace-nowrap">
                        D{d}: {dayRate.toFixed(0)}%
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Circular Gauge Ring */}
              <div className="relative w-14 h-14 flex items-center justify-center my-1">
                <svg className="w-14 h-14 -rotate-90">
                  <circle
                    cx="28"
                    cy="28"
                    r={radius}
                    stroke="rgba(0,0,0,0.08)"
                    strokeWidth="4"
                    fill="transparent"
                  />
                  <circle
                    cx="28"
                    cy="28"
                    r={radius}
                    stroke={week.accentHex}
                    strokeWidth="4"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-700"
                  />
                </svg>
                <span className="absolute font-serif font-black text-xs text-slate-800">
                  {rate.toFixed(1)}%
                </span>
              </div>

              {/* Completed checks in this week */}
              <p className="text-[10px] font-semibold text-slate-600 mt-1">
                {count.completed} / {count.total} checks
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
