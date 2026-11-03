import React from 'react';
import { WeekMeta } from '../types';

interface VisualChartsProps {
  daysInMonth: number;
  dailyRates: number[];
  weekMetas: WeekMeta[];
  weeklyRates: number[];
  weeklyCounts: { completed: number; total: number }[];
}

export const VisualCharts: React.FC<VisualChartsProps> = ({
  daysInMonth,
  dailyRates,
  weekMetas,
  weeklyRates,
  weeklyCounts,
}) => {
  const svgWidth = 600;
  const svgHeight = 90;
  const paddingX = 12;
  const paddingY = 8;
  const usableWidth = svgWidth - paddingX * 2;
  const usableHeight = svgHeight - paddingY * 2;

  const points = dailyRates.map((rate, idx) => {
    const x = paddingX + (idx / Math.max(1, daysInMonth - 1)) * usableWidth;
    const y = svgHeight - paddingY - (rate / 100) * usableHeight;
    return { x, y, rate, day: idx + 1 };
  });

  const linePath = points.reduce((acc, pt, i) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    const prev = points[i - 1];
    const cpX = (prev.x + pt.x) / 2;
    return `${acc} C ${cpX} ${prev.y}, ${cpX} ${pt.y}, ${pt.x} ${pt.y}`;
  }, '');

  const areaPath = `${linePath} L ${points[points.length - 1]?.x || usableWidth} ${svgHeight} L ${points[0]?.x || 0} ${svgHeight} Z`;

  return (
    <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-serif font-bold text-slate-800">
            Consistency Trajectory & Weekly Velocity
          </h2>
          <p className="text-[11px] text-slate-400">
            Visual momentum wave and weekly completion gauges
          </p>
        </div>
        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
          Monthly Flow
        </span>
      </div>

      {/* Top: Pastel Continuous Wave Area Chart */}
      <div className="relative mb-5 bg-[#FAFBF8] rounded-2xl p-2 border border-slate-100 overflow-hidden">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-20 overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="pastelWaveGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#DDD6FE" stopOpacity="0.30" />
              <stop offset="100%" stopColor="#FBCFE8" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="pastelWaveStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="50%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#F472B6" />
            </linearGradient>
          </defs>

          {/* Guidelines */}
          <line x1={paddingX} y1={svgHeight * 0.25} x2={svgWidth - paddingX} y2={svgHeight * 0.25} stroke="#E2E8F0" strokeDasharray="3 3" opacity="0.5" />
          <line x1={paddingX} y1={svgHeight * 0.5} x2={svgWidth - paddingX} y2={svgHeight * 0.5} stroke="#E2E8F0" strokeDasharray="3 3" opacity="0.5" />
          <line x1={paddingX} y1={svgHeight * 0.75} x2={svgWidth - paddingX} y2={svgHeight * 0.75} stroke="#E2E8F0" strokeDasharray="3 3" opacity="0.5" />

          {/* Area Fill */}
          <path d={areaPath} fill="url(#pastelWaveGradient)" />

          {/* Stroke Line */}
          <path
            d={linePath}
            fill="none"
            stroke="url(#pastelWaveStroke)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Points */}
          {points.map((pt) => (
            <circle
              key={pt.day}
              cx={pt.x}
              cy={pt.y}
              r={pt.rate > 0 ? 2.5 : 1.5}
              fill="#FFFFFF"
              stroke="#A78BFA"
              strokeWidth="1.5"
            />
          ))}
        </svg>

        <div className="flex justify-between px-2 pt-1 text-[10px] text-slate-400 font-medium">
          <span>Day 1</span>
          <span>Day 7</span>
          <span>Day 14</span>
          <span>Day 21</span>
          <span>Day {daysInMonth}</span>
        </div>
      </div>

      {/* Middle & Bottom: Pastel Weekly Columns with Circular Rings */}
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
              className="rounded-2xl p-3 border transition flex flex-col items-center justify-between"
              style={{
                backgroundColor: week.bgHex,
                borderColor: week.borderHex,
              }}
            >
              <div className="w-full text-center mb-1.5">
                <span
                  className="inline-block text-[11px] font-bold px-2 py-0.5 rounded-full mb-1"
                  style={{
                    backgroundColor: week.badgeHex,
                    color: week.textHex,
                  }}
                >
                  {week.label}
                </span>
                <p className="text-[10px] text-slate-500 font-medium">
                  Days {week.days[0]}–{week.days[week.days.length - 1]}
                </p>
              </div>

              {/* Weekly Mini Bars Chart */}
              <div className="flex items-end justify-center gap-1 h-12 w-full px-1 my-1">
                {week.days.map((d) => {
                  const dayRate = dailyRates[d - 1] || 0;
                  const barHeight = Math.max(6, (dayRate / 100) * 100);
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
                          opacity: dayRate > 0 ? 0.9 : 0.25,
                        }}
                      />
                      <span className="absolute -top-7 hidden group-hover:block bg-slate-800 text-white text-[9px] px-1.5 py-0.5 rounded shadow z-10 whitespace-nowrap">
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
                    stroke="rgba(0,0,0,0.06)"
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
                    className="transition-all duration-500"
                  />
                </svg>
                <span className="absolute font-serif font-black text-xs text-slate-800">
                  {rate.toFixed(1)}%
                </span>
              </div>

              <p className="text-[10px] font-semibold text-slate-500 mt-1">
                {count.completed} / {count.total} checks
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
