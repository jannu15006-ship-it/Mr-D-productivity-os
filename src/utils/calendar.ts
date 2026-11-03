import { WeekMeta } from '../types';

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const WEEKDAY_LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']; // Monday to Sunday

export const getDaysInMonth = (year: number, month: number): number => {
  return new Date(year, month + 1, 0).getDate();
};

export const getDayOfWeekIndex = (year: number, month: number, day: number): number => {
  const jsDay = new Date(year, month, day).getDay(); // 0 is Sunday
  return jsDay === 0 ? 6 : jsDay - 1; // 0=Monday, 6=Sunday
};

export const getWeekdayLetter = (year: number, month: number, day: number): string => {
  const idx = getDayOfWeekIndex(year, month, day);
  return WEEKDAY_LETTERS[idx];
};

export const getWeekMetaList = (daysCount: number): WeekMeta[] => {
  const weeks: WeekMeta[] = [
    {
      weekNum: 1,
      label: 'Week 1',
      days: [],
      colorKey: 'w1',
      bgHex: '#F0F7FF',       // Soft Pastel Sky
      accentHex: '#60A5FA',
      badgeHex: '#DBEAFE',
      borderHex: '#93C5FD',
      textHex: '#1E40AF',
    },
    {
      weekNum: 2,
      label: 'Week 2',
      days: [],
      colorKey: 'w2',
      bgHex: '#FDF2F8',       // Soft Pastel Blush Rose
      accentHex: '#F472B6',
      badgeHex: '#FCE7F3',
      borderHex: '#FBCFE8',
      textHex: '#9D174D',
    },
    {
      weekNum: 3,
      label: 'Week 3',
      days: [],
      colorKey: 'w3',
      bgHex: '#F0FDF4',       // Soft Pastel Mint
      accentHex: '#34D399',
      badgeHex: '#DCFCE7',
      borderHex: '#A7F3D0',
      textHex: '#065F46',
    },
    {
      weekNum: 4,
      label: 'Week 4',
      days: [],
      colorKey: 'w4',
      bgHex: '#FFFBEB',       // Soft Pastel Buttercup Amber
      accentHex: '#FBBF24',
      badgeHex: '#FEF3C7',
      borderHex: '#FDE68A',
      textHex: '#92400E',
    },
    {
      weekNum: 5,
      label: 'Week 5',
      days: [],
      colorKey: 'w5',
      bgHex: '#F5F3FF',       // Soft Pastel Lavender
      accentHex: '#A78BFA',
      badgeHex: '#EDE9FE',
      borderHex: '#DDD6FE',
      textHex: '#5B21B6',
    },
  ];

  for (let d = 1; d <= daysCount; d++) {
    if (d <= 7) weeks[0].days.push(d);
    else if (d <= 14) weeks[1].days.push(d);
    else if (d <= 21) weeks[2].days.push(d);
    else if (d <= 28) weeks[3].days.push(d);
    else weeks[4].days.push(d);
  }

  return weeks.filter((w) => w.days.length > 0);
};

export const getWeekForDay = (day: number): number => {
  if (day <= 7) return 1;
  if (day <= 14) return 2;
  if (day <= 21) return 3;
  if (day <= 28) return 4;
  return 5;
};
