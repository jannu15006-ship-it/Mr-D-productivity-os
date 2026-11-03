import React, { useState, useEffect } from 'react';
import { DiaryEntry, DiaryMood, Habit } from '../types';
import { 
  loadAllDiaryEntries, 
  upsertDiaryEntry, 
  removeDiaryEntry, 
  getDiaryEntryByDate 
} from '../utils/diaryStorage';
import { 
  BookHeart, 
  Calendar, 
  CheckCircle2, 
  Save, 
  Trash2, 
  Sparkles, 
  Smile, 
  Zap, 
  Heart, 
  CloudSun, 
  CloudRain, 
  Tag, 
  Search 
} from 'lucide-react';

interface DailyDiaryPageProps {
  currentYear: number;
  currentMonth: number;
  habits: Habit[];
  monthCompletions: Record<string, boolean>;
  onTriggerConfetti: () => void;
}

export const DailyDiaryPage: React.FC<DailyDiaryPageProps> = ({
  currentYear,
  currentMonth,
  habits,
  monthCompletions,
  onTriggerConfetti,
}) => {
  const getTodayFormatted = () => new Date().toISOString().split('T')[0];

  const [selectedDate, setSelectedDate] = useState<string>(getTodayFormatted());
  const [entries, setEntries] = useState<DiaryEntry[]>(() => loadAllDiaryEntries());

  // Current entry form state
  const [mood, setMood] = useState<DiaryMood>('energy');
  const [title, setTitle] = useState('');
  const [highlight, setHighlight] = useState('');
  const [gratitude, setGratitude] = useState('');
  const [content, setContent] = useState('');
  const [tomorrowFocus, setTomorrowFocus] = useState('');
  const [tags, setTags] = useState<string[]>(['Reflection']);
  const [isSaved, setIsSaved] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Load entry whenever selectedDate changes
  useEffect(() => {
    const existing = getDiaryEntryByDate(selectedDate);
    if (existing) {
      setMood(existing.mood);
      setTitle(existing.title);
      setHighlight(existing.highlight);
      setGratitude(existing.gratitude);
      setContent(existing.content);
      setTomorrowFocus(existing.tomorrowFocus);
      setTags(existing.tags || ['Reflection']);
    } else {
      // Clean slate for new date
      setMood('calm');
      setTitle('');
      setHighlight('');
      setGratitude('');
      setContent('');
      setTomorrowFocus('');
      setTags(['Daily']);
    }
    setIsSaved(false);
  }, [selectedDate]);

  const handleSave = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const entry: DiaryEntry = {
      id: `diary_${selectedDate}`,
      dateString: selectedDate,
      mood,
      title: title.trim() || `Daily Reflection (${selectedDate})`,
      highlight: highlight.trim(),
      gratitude: gratitude.trim(),
      content: content.trim(),
      tomorrowFocus: tomorrowFocus.trim(),
      tags,
      updatedAt: new Date().toISOString(),
    };

    const updated = upsertDiaryEntry(entry);
    setEntries(updated);
    setIsSaved(true);
    onTriggerConfetti();
    setTimeout(() => setIsSaved(false), 2500);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this diary entry?')) {
      const updated = removeDiaryEntry(id);
      setEntries(updated);
      if (selectedDate === id.replace('diary_', '')) {
        setTitle('');
        setContent('');
        setHighlight('');
        setGratitude('');
        setTomorrowFocus('');
      }
    }
  };

  // Derive which day of the month this is to show habit completion synergy
  const dateObj = new Date(selectedDate);
  const selectedDayNum = dateObj.getDate();
  const isSelectedDateInCurrentMonth = 
    dateObj.getFullYear() === currentYear && dateObj.getMonth() === currentMonth;

  const completedHabitsForSelectedDate = isSelectedDateInCurrentMonth
    ? habits.filter((h) => monthCompletions[`${h.id}_${selectedDayNum}`])
    : [];

  const filteredEntries = entries.filter((e) => {
    const q = searchQuery.toLowerCase();
    return (
      e.title.toLowerCase().includes(q) ||
      e.content.toLowerCase().includes(q) ||
      e.dateString.includes(q) ||
      e.highlight.toLowerCase().includes(q)
    );
  });

  const moodsList: { id: DiaryMood; label: string; icon: string; style: string }[] = [
    { id: 'happy', label: 'Joyful & Happy', icon: '💖', style: 'border-rose-200 bg-rose-50 text-rose-800' },
    { id: 'energy', label: 'High Energy & Focus', icon: '⚡', style: 'border-amber-200 bg-amber-50 text-amber-800' },
    { id: 'calm', label: 'Calm & Grounded', icon: '🌿', style: 'border-emerald-200 bg-emerald-50 text-emerald-800' },
    { id: 'reflective', label: 'Quiet & Thinking', icon: '☁️', style: 'border-sky-200 bg-sky-50 text-sky-800' },
    { id: 'tired', label: 'Low Battery / Rest', icon: '🌧️', style: 'border-purple-200 bg-purple-50 text-purple-800' },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Header of Diary Page */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500 border border-rose-100">
            <BookHeart className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-serif font-bold text-slate-800 flex items-center gap-2">
              Mr D Daily Diary & Reflection
            </h2>
            <p className="text-xs text-slate-400">
              Gentle mindful journaling • Synchronized with your daily habit consistency
            </p>
          </div>
        </div>

        {/* Date Selector */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedDate(getTodayFormatted())}
            className={`px-3 py-1.5 text-xs font-semibold rounded-2xl border transition ${
              selectedDate === getTodayFormatted()
                ? 'bg-rose-100 border-rose-300 text-rose-800'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            Today
          </button>
          <div className="flex items-center bg-[#FAFBF8] px-3 py-1.5 rounded-2xl border border-slate-200 text-xs">
            <Calendar className="w-4 h-4 text-slate-400 mr-2" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-transparent font-medium text-slate-800 focus:outline-none cursor-pointer"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: The Diary Writing Area */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs">
            {/* Mood Selector Row */}
            <div className="mb-5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Today's Mood & Energy Check-in
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {moodsList.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMood(m.id)}
                    className={`p-2.5 rounded-2xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                      mood === m.id
                        ? `${m.style} shadow-xs scale-102 font-bold`
                        : 'border-slate-200 bg-[#FAFBF8] text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>{m.icon}</span>
                    <span className="truncate">{m.label.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Entry Title */}
            <div className="mb-4">
              <input
                type="text"
                placeholder="Give today a title (e.g. Breakthrough coding & productive calm)..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-base font-serif font-bold text-slate-800 placeholder-slate-300 border-b border-slate-100 pb-2 focus:outline-none focus:border-rose-300"
              />
            </div>

            {/* Structured Prompts Grid (ADHD Friendly) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
              <div className="p-3.5 rounded-2xl bg-rose-50/50 border border-rose-100/80">
                <label className="block text-[11px] font-bold text-rose-800 mb-1 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-rose-500" /> Highlight of My Day
                </label>
                <input
                  type="text"
                  placeholder="What made you proud or excited today?"
                  value={highlight}
                  onChange={(e) => setHighlight(e.target.value)}
                  className="w-full text-xs bg-white/80 p-2 rounded-xl border border-rose-200/70 focus:outline-none focus:bg-white text-slate-800"
                />
              </div>

              <div className="p-3.5 rounded-2xl bg-amber-50/50 border border-amber-100/80">
                <label className="block text-[11px] font-bold text-amber-800 mb-1 flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-amber-500 fill-amber-400" /> Grateful For
                </label>
                <input
                  type="text"
                  placeholder="A small moment, person, or comfort..."
                  value={gratitude}
                  onChange={(e) => setGratitude(e.target.value)}
                  className="w-full text-xs bg-white/80 p-2 rounded-xl border border-amber-200/70 focus:outline-none focus:bg-white text-slate-800"
                />
              </div>
            </div>

            {/* Freeform Daily Diary Notes */}
            <div className="mb-4">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Daily Reflections & Notes
              </label>
              <textarea
                rows={7}
                placeholder="Write freely about your day, what you worked on, how you felt, or creative ideas you want to remember..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full p-4 rounded-2xl border border-slate-200 bg-[#FAFBF8] text-xs text-slate-800 leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-300 resize-none"
              />
            </div>

            {/* Tomorrow Focus */}
            <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100 mb-5">
              <label className="block text-[11px] font-bold text-emerald-800 mb-1 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Tomorrow's #1 Focus
              </label>
              <input
                type="text"
                placeholder="The single most important milestone for tomorrow..."
                value={tomorrowFocus}
                onChange={(e) => setTomorrowFocus(e.target.value)}
                className="w-full text-xs bg-white/90 p-2 rounded-xl border border-emerald-200/70 focus:outline-none focus:bg-white text-slate-800"
              />
            </div>

            {/* Action Bar */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <Tag className="w-3.5 h-3.5 text-slate-400" />
                {['Mindset', 'Productivity', 'Milestone'].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      if (tags.includes(tag)) setTags(tags.filter((t) => t !== tag));
                      else setTags([...tags, tag]);
                    }}
                    className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border transition ${
                      tags.includes(tag)
                        ? 'bg-rose-100 border-rose-300 text-rose-800'
                        : 'bg-slate-100 border-slate-200 text-slate-500'
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>

              <button
                onClick={() => handleSave()}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-rose-400 to-indigo-400 hover:from-rose-500 hover:to-indigo-500 text-white font-bold text-xs shadow-xs transition active:scale-98"
              >
                <Save className="w-4 h-4" />
                <span>{isSaved ? 'Saved to Diary! ✨' : 'Save Diary Entry'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Habit Synergy & Past Entries History */}
        <div className="space-y-5">
          {/* Synchronized Habit Recap for this date */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs">
            <h3 className="text-sm font-serif font-bold text-slate-800 mb-1 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Habits Completed on this Date
            </h3>
            <p className="text-[11px] text-slate-400 mb-3">
              {completedHabitsForSelectedDate.length} of {habits.length} habits done
            </p>

            {completedHabitsForSelectedDate.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-3 text-center bg-slate-50 rounded-2xl border border-slate-100">
                No habit checks recorded for this date in the Habit Matrix yet.
              </p>
            ) : (
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {completedHabitsForSelectedDate.map((h) => (
                  <div
                    key={h.id}
                    className="flex items-center gap-2 p-2 rounded-xl bg-emerald-50/50 border border-emerald-100/60 text-xs text-slate-700"
                  >
                    <span>{h.emoji}</span>
                    <span className="font-medium truncate">{h.title}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Past Diary Entries Archive */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs flex flex-col max-h-[500px]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-serif font-bold text-slate-800">
                Past Diary Archive
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                {entries.length} entries
              </span>
            </div>

            {/* Search */}
            <div className="relative mb-3">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search past memories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 bg-[#FAFBF8] focus:outline-none focus:bg-white"
              />
            </div>

            <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
              {filteredEntries.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">No diary entries found.</p>
              ) : (
                filteredEntries.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedDate(item.dateString)}
                    className={`p-3 rounded-2xl border cursor-pointer transition text-xs flex flex-col gap-1.5 ${
                      selectedDate === item.dateString
                        ? 'border-rose-300 bg-rose-50/40 shadow-2xs'
                        : 'border-slate-100 bg-[#FAFBF8] hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800 truncate">
                        {item.title}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(item.id);
                        }}
                        className="text-slate-400 hover:text-red-500 p-0.5"
                        title="Delete entry"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-slate-400">
                      <span>{item.dateString}</span>
                      <span className="capitalize px-1.5 py-0.5 rounded-md bg-white border border-slate-200">
                        {item.mood}
                      </span>
                    </div>

                    {item.highlight && (
                      <p className="text-[11px] text-slate-600 truncate italic">
                        "{item.highlight}"
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
