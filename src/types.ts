export type HabitCategory = 'wellness' | 'focus' | 'health' | 'learning' | 'routine';

export interface Habit {
  id: string;
  title: string;
  emoji: string;
  category: HabitCategory;
  goalDays: number;
  createdAt: string;
}

export type HabitCompletionMap = Record<string, boolean>; // key: `${habitId}_${day}`

export interface MonthData {
  year: number;
  month: number; // 0-indexed: 0 = Jan, 10 = Nov
  completions: HabitCompletionMap;
  notes?: Record<number, string>;
}

export interface UserStats {
  xp: number;
  level: number;
  currentStreak: number;
  bestStreak: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  isPro: boolean;
  plan: 'free_trial' | 'pro_monthly';
  planPrice: string; // "₹20/month"
  subscribedDate?: string;
  customUpiId?: string;
}

export interface WeekMeta {
  weekNum: number;
  label: string;
  days: number[];
  colorKey: 'w1' | 'w2' | 'w3' | 'w4' | 'w5';
  bgHex: string;
  accentHex: string;
  badgeHex: string;
  borderHex: string;
  textHex: string;
}

export type DiaryMood = 'happy' | 'energy' | 'calm' | 'reflective' | 'tired';

export interface DiaryEntry {
  id: string;
  dateString: string; // YYYY-MM-DD
  mood: DiaryMood;
  title: string;
  highlight: string;
  gratitude: string;
  content: string;
  tomorrowFocus: string;
  tags: string[];
  updatedAt: string;
}

export type ActiveTab = 'tracker' | 'diary';
export type AmbientSoundType = 'off' | 'rain' | 'waves' | 'brown' | 'zen';
