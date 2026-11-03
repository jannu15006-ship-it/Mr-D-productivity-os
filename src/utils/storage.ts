import { Habit, MonthData, UserStats } from '../types';
import { getDaysInMonth } from './calendar';

// Clean, customizable starter habits for a new user
export const DEFAULT_HABITS: Habit[] = [
  {
    id: 'h1',
    title: 'Morning Yoga / Walk',
    emoji: '🧘',
    category: 'wellness',
    goalDays: 25,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h2',
    title: 'Deep Work / Coding Session',
    emoji: '💻',
    category: 'focus',
    goalDays: 24,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h3',
    title: 'Read 15 Pages',
    emoji: '📖',
    category: 'learning',
    goalDays: 20,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h4',
    title: 'Hydrate 2.5 Liters',
    emoji: '💧',
    category: 'health',
    goalDays: 30,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h5',
    title: 'Evening Journal & Review',
    emoji: '✨',
    category: 'routine',
    goalDays: 22,
    createdAt: new Date().toISOString(),
  },
];

export const HABIT_TEMPLATES: Record<string, Omit<Habit, 'id' | 'createdAt'>[]> = {
  student: [
    { title: 'Attend Lectures On Time', emoji: '🎓', category: 'routine', goalDays: 22 },
    { title: 'Revise Daily Notes (1 Hr)', emoji: '📚', category: 'learning', goalDays: 20 },
    { title: 'Solve 2 DSA Problems', emoji: '💻', category: 'focus', goalDays: 25 },
    { title: 'Sleep Before 11 PM', emoji: '🌙', category: 'health', goalDays: 26 },
  ],
  fitness: [
    { title: 'Gym / 30 Min Workout', emoji: '🏋️', category: 'health', goalDays: 20 },
    { title: 'Zero Junk & Sugar', emoji: '🥗', category: 'health', goalDays: 25 },
    { title: '10,000 Steps Daily', emoji: '🚶', category: 'health', goalDays: 28 },
    { title: 'Drink 3L Water', emoji: '💧', category: 'health', goalDays: 30 },
  ],
  wellness: [
    { title: 'Morning Meditation (10m)', emoji: '🧘', category: 'wellness', goalDays: 25 },
    { title: 'Screen-Free 1st Hour', emoji: '📵', category: 'wellness', goalDays: 22 },
    { title: 'Gratitude Journal', emoji: '📓', category: 'routine', goalDays: 28 },
    { title: 'Read 20 Mins', emoji: '📖', category: 'learning', goalDays: 20 },
  ],
};

const HABITS_KEY = 'mrd_habits_v3';
const MONTHS_KEY_PREFIX = 'mrd_month_v3_';
const STATS_KEY = 'mrd_stats_v3';

export const loadHabits = (): Habit[] => {
  try {
    const raw = localStorage.getItem(HABITS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (err) {
    console.error('Failed to load habits from localStorage', err);
  }
  return DEFAULT_HABITS;
};

export const saveHabits = (habits: Habit[]) => {
  try {
    localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
  } catch (err) {
    console.error('Failed to save habits', err);
  }
};

// Pure clean month data: completely clean completions for user customization!
export const loadMonthData = (year: number, month: number): MonthData => {
  const key = `${MONTHS_KEY_PREFIX}${year}_${month}`;
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Failed to load month data', err);
  }

  // Clean slate for new user entries
  const initialData: MonthData = {
    year,
    month,
    completions: {}, // Empty: user inputs their real entries!
  };
  saveMonthData(initialData);
  return initialData;
};

export const saveMonthData = (data: MonthData) => {
  const key = `${MONTHS_KEY_PREFIX}${data.year}_${data.month}`;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.error('Failed to save month data', err);
  }
};

export const loadUserStats = (): UserStats => {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Ignore
  }
  return {
    xp: 0,
    level: 1,
    currentStreak: 0,
    bestStreak: 0,
  };
};

export const saveUserStats = (stats: UserStats) => {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch (err) {
    console.error('Failed to save stats', err);
  }
};

// Export to CSV for Excel / Google Sheets
export const exportMonthToCSV = (
  year: number,
  monthName: string,
  habits: Habit[],
  completions: Record<string, boolean>,
  daysInMonth: number
) => {
  let csv = `Habit,Category,Goal,Achieved,Percentage,`;
  for (let d = 1; d <= daysInMonth; d++) {
    csv += `Day ${d},`;
  }
  csv += `\n`;

  habits.forEach((h) => {
    let achieved = 0;
    const dayCols: string[] = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const isDone = !!completions[`${h.id}_${d}`];
      if (isDone) achieved++;
      dayCols.push(isDone ? '1' : '0');
    }
    const pct = ((achieved / (h.goalDays || daysInMonth)) * 100).toFixed(1);
    csv += `"${h.emoji} ${h.title}",${h.category},${h.goalDays},${achieved},${pct}%,${dayCols.join(',')}\n`;
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `MrD_HabitTracker_${monthName}_${year}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Export full backup JSON
export const exportBackupJSON = (habits: Habit[], monthData: MonthData, stats: UserStats) => {
  const backup = {
    version: '3.0.0',
    exportDate: new Date().toISOString(),
    habits,
    monthData,
    stats,
  };

  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `MrD_ProductivityOS_Backup_${Date.now()}.json`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
