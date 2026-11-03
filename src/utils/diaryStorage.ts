import { DiaryEntry } from '../types';

const DIARY_KEY = 'mrd_diary_entries_v1';

const getTodayString = () => new Date().toISOString().split('T')[0];

export const INITIAL_DIARY_ENTRIES: DiaryEntry[] = [
  {
    id: 'diary_welcome',
    dateString: getTodayString(),
    mood: 'energy',
    title: 'Building Mr D & Embracing Consistency',
    highlight: 'Designing the pastel habit operating system and focusing on high-impact work.',
    gratitude: 'Grateful for creative clarity, good coffee, and having a dedicated space to reflect.',
    content: 'Today was an inspiring session. Turning consistency into a game transforms how daily habits feel. Focusing on small, gentle micro-wins instead of pressure makes all the difference.',
    tomorrowFocus: 'Complete tomorrow’s core habits early in the morning and review progress.',
    tags: ['Productivity', 'Milestone', 'Mindset'],
    updatedAt: new Date().toISOString(),
  },
];

export const loadAllDiaryEntries = (): DiaryEntry[] => {
  try {
    const raw = localStorage.getItem(DIARY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (err) {
    console.error('Failed to load diary entries', err);
  }
  return INITIAL_DIARY_ENTRIES;
};

export const saveDiaryEntriesList = (entries: DiaryEntry[]) => {
  try {
    localStorage.setItem(DIARY_KEY, JSON.stringify(entries));
  } catch (err) {
    console.error('Failed to save diary entries', err);
  }
};

export const getDiaryEntryByDate = (dateString: string): DiaryEntry | null => {
  const entries = loadAllDiaryEntries();
  return entries.find((e) => e.dateString === dateString) || null;
};

export const upsertDiaryEntry = (entry: DiaryEntry): DiaryEntry[] => {
  const entries = loadAllDiaryEntries();
  const existingIndex = entries.findIndex((e) => e.dateString === entry.dateString);
  let updated: DiaryEntry[];

  if (existingIndex >= 0) {
    updated = [...entries];
    updated[existingIndex] = {
      ...entry,
      updatedAt: new Date().toISOString(),
    };
  } else {
    updated = [
      {
        ...entry,
        id: entry.id || `diary_${Date.now()}`,
        updatedAt: new Date().toISOString(),
      },
      ...entries,
    ];
  }

  saveDiaryEntriesList(updated);
  return updated;
};

export const removeDiaryEntry = (id: string): DiaryEntry[] => {
  const entries = loadAllDiaryEntries();
  const updated = entries.filter((e) => e.id !== id);
  saveDiaryEntriesList(updated);
  return updated;
};
