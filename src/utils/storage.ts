import { Habit, MonthData, UserStats } from '../types';
import { getDaysInMonth } from './calendar';

export const INITIAL_HABITS: Habit[] = [
  {
    id: 'h1',
    title: 'Read 15 pages of a book',
    emoji: '📖',
    category: 'learning',
    goalDays: 25,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h2',
    title: 'Practice instrument / creative',
    emoji: '🎸',
    category: 'routine',
    goalDays: 22,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h3',
    title: 'Complete assignments / deep work',
    emoji: '💻',
    category: 'focus',
    goalDays: 24,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h4',
    title: 'Wake up before 7:00 AM',
    emoji: '🌅',
    category: 'routine',
    goalDays: 25,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h5',
    title: 'No sugar or junk food',
    emoji: '🥗',
    category: 'health',
    goalDays: 26,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h6',
    title: 'Organize study desk & space',
    emoji: '🧹',
    category: 'routine',
    goalDays: 20,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h7',
    title: 'Meditate for 10 minutes',
    emoji: '🧘',
    category: 'wellness',
    goalDays: 22,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h8',
    title: 'Drink 2.5L water',
    emoji: '💧',
    category: 'health',
    goalDays: 30,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h9',
    title: 'Practice language / Spanish',
    emoji: '🗣️',
    category: 'learning',
    goalDays: 20,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h10',
    title: 'Skincare morning & night',
    emoji: '🧴',
    category: 'wellness',
    goalDays: 28,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h11',
    title: 'Connect with a friend / mentor',
    emoji: '🤝',
    category: 'wellness',
    goalDays: 16,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h12',
    title: '30 mins workout / brisk walk',
    emoji: '🏃',
    category: 'health',
    goalDays: 22,
    createdAt: new Date().toISOString(),
  },
];

const HABITS_KEY = 'mrd_habits_v2';
const MONTHS_KEY_PREFIX = 'mrd_month_v2_';
const STATS_KEY = 'mrd_stats_v2';
const THEME_KEY = 'mrd_theme_v2';

// Generates realistic sample completions mirroring the Streako reference
export const generateSampleMonthData = (year: number, month: number, habits: Habit[]): Record<string, boolean> => {
  const completions: Record<string, boolean> = {};
  const daysInMonth = getDaysInMonth(year, month);

  // Deterministic seed pattern so it matches Streako's ~58% completion
  habits.forEach((habit, hIdx) => {
    // Different completion probabilities per habit
    const baseProb = 0.45 + (12 - hIdx) * 0.025; // Earlier habits have ~75% completion
    for (let day = 1; day <= daysInMonth; day++) {
      // Deterministic pseudorandom hash
      const hash = Math.sin(day * 13.37 + hIdx * 37.11 + month * 5.7) * 10000;
      const rand = hash - Math.floor(hash);
      if (rand < baseProb) {
        completions[`${habit.id}_${day}`] = true;
      }
    }
  });

  return completions;
};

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
  return INITIAL_HABITS;
};

export const saveHabits = (habits: Habit[]) => {
  try {
    localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
  } catch (err) {
    console.error('Failed to save habits', err);
  }
};

export const loadMonthData = (year: number, month: number, currentHabits: Habit[]): MonthData => {
  const key = `${MONTHS_KEY_PREFIX}${year}_${month}`;
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Failed to load month data', err);
  }

  // If no saved data for this month, initialize with sample data
  const sampleCompletions = generateSampleMonthData(year, month, currentHabits);
  const initialData: MonthData = {
    year,
    month,
    completions: sampleCompletions,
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
    xp: 2120,
    level: 6,
    currentStreak: 12,
    bestStreak: 21,
  };
};

export const saveUserStats = (stats: UserStats) => {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch (err) {
    console.error('Failed to save stats', err);
  }
};

export const loadTheme = (): 'pastel' | 'dark' => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'pastel' || saved === 'dark') return saved;
  } catch {
    // Ignore
  }
  return 'pastel'; // Default to the Streako pastel aesthetic
};

export const saveTheme = (theme: 'pastel' | 'dark') => {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
};

// Export to CSV for spreadsheet compatibility (Excel / Google Sheets)
export const exportMonthToCSV = (year: number, monthName: string, habits: Habit[], completions: Record<string, boolean>, daysInMonth: number) => {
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
    version: '2.0.0',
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
