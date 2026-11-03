import { WeekMeta } from '../types';

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const WEEKDAY_LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']; // Monday first

export const getDaysInMonth = (year: number, month: number): number => {
  return new Date(year, month + 1, 0).getDate();
};

// Returns day of week for a specific day in month: 0=Mon, 1=Tue, ..., 6=Sun
export const getDayOfWeekIndex = (year: number, month: number, day: number): number => {
  const jsDay = new Date(year, month, day).getDay(); // 0 is Sunday
  return jsDay === 0 ? 6 : jsDay - 1; // Map so 0 is Monday, 6 is Sunday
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
      bgHex: '#EEF2FF',      // Soft Indigo / Sky
      accentHex: '#6366F1',
      badgeHex: '#C7D2FE',
      borderHex: '#A5B4FC',
    },
    {
      weekNum: 2,
      label: 'Week 2',
      days: [],
      colorKey: 'w2',
      bgHex: '#FDF2F8',      // Rosy Pink / Coral
      accentHex: '#EC4899',
      badgeHex: '#FBCFE8',
      borderHex: '#F472B6',
    },
    {
      weekNum: 3,
      label: 'Week 3',
      days: [],
      colorKey: 'w3',
      bgHex: '#ECFDF5',      // Mint Teal
      accentHex: '#10B981',
      badgeHex: '#A7F3D0',
      borderHex: '#34D399',
    },
    {
      weekNum: 4,
      label: 'Week 4',
      days: [],
      colorKey: 'w4',
      bgHex: '#FFFBEB',      // Pastel Amber / Gold
      accentHex: '#F59E0B',
      badgeHex: '#FDE68A',
      borderHex: '#FBBF24',
    },
    {
      weekNum: 5,
      label: 'Week 5',
      days: [],
      colorKey: 'w5',
      bgHex: '#F5F3FF',      // Soft Lavender / Lilac
      accentHex: '#8B5CF6',
      badgeHex: '#DDD6FE',
      borderHex: '#A78BFA',
    },
  ];

  for (let d = 1; d <= daysCount; d++) {
    if (d <= 7) weeks[0].days.push(d);
    else if (d <= 14) weeks[1].days.push(d);
    else if (d <= 21) weeks[2].days.push(d);
    else if (d <= 28) weeks[3].days.push(d);
    else weeks[4].days.push(d);
  }

  // Filter out Week 5 if month has 28 days and no days in week 5
  return weeks.filter((w) => w.days.length > 0);
};

export const getWeekForDay = (day: number): number => {
  if (day <= 7) return 1;
  if (day <= 14) return 2;
  if (day <= 21) return 3;
  if (day <= 28) return 4;
  return 5;
};
