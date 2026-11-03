import React, { useState } from 'react';
import { Habit, HabitCategory, WeekMeta } from '../types';
import { getWeekdayLetter, getWeekForDay } from '../utils/calendar';
import { 
  Check, 
  Plus, 
  Trash2, 
  Filter, 
  BarChart2, 
  Sparkles,
  ArrowUpDown
} from 'lucide-react';

interface HabitSpreadsheetProps {
  currentYear: number;
  currentMonth: number;
  daysInMonth: number;
  todayDay: number | null; // null if not current month
  habits: Habit[];
  completions: Record<string, boolean>;
  weekMetas: WeekMeta[];
  onToggleCell: (habitId: string, day: number, clientX?: number, clientY?: number) => void;
  onAddHabit: (newHabit: Omit<Habit, 'id' | 'createdAt'>) => void;
  onDeleteHabit: (id: string) => void;
}

export const HabitSpreadsheet: React.FC<HabitSpreadsheetProps> = ({
  currentYear,
  currentMonth,
  daysInMonth,
  todayDay,
  habits,
  completions,
  weekMetas,
  onToggleCell,
  onAddHabit,
  onDeleteHabit,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newEmoji, setNewEmoji] = useState('✨');
  const [newCategory, setNewCategory] = useState<HabitCategory>('wellness');
  const [newGoal, setNewGoal] = useState<number>(25);

  // Filter habits
  const filteredHabits = habits.filter((h) => {
    if (selectedCategory === 'all') return true;
    return h.category === selectedCategory;
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    onAddHabit({
      title: newTitle.trim(),
      emoji: newEmoji.trim() || '✨',
      category: newCategory,
      goalDays: Number(newGoal) || 25,
    });

    setNewTitle('');
    setNewEmoji('✨');
    setNewGoal(25);
    setShowAddModal(false);
  };

  const getWeekColor = (day: number) => {
    const weekNum = getWeekForDay(day);
    const meta = weekMetas.find((w) => w.weekNum === weekNum) || weekMetas[0];
    return meta;
  };

  return (
    <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-3xl border border-slate-200/80 dark:border-slate-700/80 shadow-subtle p-5">
      {/* Top Spreadsheet Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-3 border-b border-slate-100 dark:border-slate-700/80">
        <div>
          <h2 className="text-xl font-serif font-bold text-slate-800 dark:text-white flex items-center gap-2">
            Daily Habits Matrix
            <span className="text-xs font-sans font-normal px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
              {filteredHabits.length} habits
            </span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Interactive spreadsheet tracker • Click any cell to toggle your daily checkmark
          </p>
        </div>

        {/* Categories & Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Category Filter */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700/60 p-1 rounded-2xl text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-400 ml-1.5" />
            {(['all', 'wellness', 'focus', 'health', 'learning', 'routine'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded-xl capitalize font-medium transition ${
                  selectedCategory === cat
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-semibold'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Add Habit Button */}
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 shadow-sm transition active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add Habit</span>
          </button>
        </div>
      </div>

      {/* Spreadsheet Table Container */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200/90 dark:border-slate-700">
        <table className="w-full border-collapse text-left text-xs min-w-[950px]">
          {/* Table Header: Week Groups */}
          <thead>
            <tr className="bg-slate-100/70 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
              <th className="py-2.5 px-3 font-semibold w-10 text-center border-r border-slate-200 dark:border-slate-700">
                #
              </th>
              <th className="py-2.5 px-3 font-semibold min-w-[210px] border-r border-slate-200 dark:border-slate-700">
                Habit / Routine
              </th>

              {/* Week Spanning Headers */}
              {weekMetas.map((week) => (
                <th
                  key={week.weekNum}
                  colSpan={week.days.length}
                  className="py-1 px-1 font-bold text-center border-r border-slate-200 dark:border-slate-700"
                  style={{
                    backgroundColor: week.bgHex,
                    color: '#0F172A',
                  }}
                >
                  <div className="flex items-center justify-center gap-1 text-[11px]">
                    <span
                      className="px-2 py-0.5 rounded-md font-bold"
                      style={{ backgroundColor: week.badgeHex }}
                    >
                      {week.label}
                    </span>
                  </div>
                </th>
              ))}

              {/* Summary Columns Header */}
              <th className="py-2 px-2 font-semibold text-center border-r border-slate-200 dark:border-slate-700 w-16">
                Goal
              </th>
              <th className="py-2 px-3 font-semibold text-center border-r border-slate-200 dark:border-slate-700 w-28">
                Progress
              </th>
              <th className="py-2 px-2 font-semibold text-center border-r border-slate-200 dark:border-slate-700 w-16">
                Done
              </th>
              <th className="py-2 px-2 font-semibold text-center w-10">
                
              </th>
            </tr>

            {/* Table Subheader: Days & Weekday Initials */}
            <tr className="bg-slate-50 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-700 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
              <th className="py-1.5 px-1 text-center border-r border-slate-200 dark:border-slate-700"></th>
              <th className="py-1.5 px-3 border-r border-slate-200 dark:border-slate-700 font-medium">
                Day of Month →
              </th>

              {/* Day numbers & weekday initials */}
              {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                const weekday = getWeekdayLetter(currentYear, currentMonth, day);
                const isToday = todayDay === day;
                const isWeekend = weekday === 'S';
                const weekMeta = getWeekColor(day);

                return (
                  <th
                    key={day}
                    className={`py-1 px-0.5 text-center min-w-[24px] max-w-[28px] border-r border-slate-200/60 dark:border-slate-800 transition-colors ${
                      isToday
                        ? 'bg-amber-100 dark:bg-amber-950/60 font-bold text-amber-900 dark:text-amber-300 ring-2 ring-amber-400 inset-0'
                        : isWeekend
                        ? 'bg-slate-100/50 dark:bg-slate-800/40'
                        : ''
                    }`}
                  >
                    <div className="flex flex-col items-center">
                      <span className="text-[9px] text-slate-400 dark:text-slate-500">{weekday}</span>
                      <span className={`text-[11px] ${isToday ? 'font-black text-amber-600' : 'text-slate-700 dark:text-slate-200'}`}>
                        {day}
                      </span>
                    </div>
                  </th>
                );
              })}

              <th className="py-1.5 px-1 text-center border-r border-slate-200 dark:border-slate-700">Days</th>
              <th className="py-1.5 px-1 text-center border-r border-slate-200 dark:border-slate-700">% Rate</th>
              <th className="py-1.5 px-1 text-center border-r border-slate-200 dark:border-slate-700">Count</th>
              <th className="py-1.5 px-1 text-center"></th>
            </tr>
          </thead>

          {/* Table Body: Habit Rows */}
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-800 dark:text-slate-200">
            {filteredHabits.map((habit, idx) => {
              // Calculate completion stats for this habit
              let doneCount = 0;
              for (let d = 1; d <= daysInMonth; d++) {
                if (completions[`${habit.id}_${d}`]) doneCount++;
              }
              const goal = habit.goalDays || daysInMonth;
              const pct = Math.min(100, Math.round((doneCount / goal) * 100));

              return (
                <tr
                  key={habit.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-700/30 transition-colors group"
                >
                  {/* Habit # */}
                  <td className="py-2.5 px-2 text-center font-bold text-slate-400 text-xs border-r border-slate-100 dark:border-slate-800">
                    {idx + 1}
                  </td>

                  {/* Habit Title + Emoji + Category */}
                  <td className="py-2.5 px-3 border-r border-slate-200/90 dark:border-slate-700">
                    <div className="flex items-center gap-2">
                      <span className="text-base shrink-0">{habit.emoji}</span>
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900 dark:text-white truncate text-xs">
                          {habit.title}
                        </p>
                        <span className="text-[10px] text-slate-400 capitalize">
                          {habit.category}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Daily Checkbox Matrix Cells */}
                  {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                    const isChecked = !!completions[`${habit.id}_${day}`];
                    const weekMeta = getWeekColor(day);
                    const isToday = todayDay === day;

                    return (
                      <td
                        key={day}
                        onClick={(e) => onToggleCell(habit.id, day, e.clientX, e.clientY)}
                        className={`py-1.5 px-0.5 text-center cursor-pointer border-r border-slate-100 dark:border-slate-800 select-none transition-all ${
                          isToday ? 'bg-amber-50/40 dark:bg-amber-950/20' : ''
                        }`}
                        title={`${habit.title} - Day ${day}`}
                      >
                        <div
                          className={`w-6 h-6 mx-auto rounded-lg flex items-center justify-center transition-all duration-150 ${
                            isChecked
                              ? 'cell-pop shadow-xs'
                              : 'bg-slate-100/70 hover:bg-slate-200/70 dark:bg-slate-700/40 dark:hover:bg-slate-700'
                          }`}
                          style={
                            isChecked
                              ? {
                                  backgroundColor: weekMeta.borderHex,
                                  color: '#0F172A',
                                }
                              : undefined
                          }
                        >
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                      </td>
                    );
                  })}

                  {/* Summary Goal */}
                  <td className="py-2 px-2 text-center font-semibold text-slate-500 dark:text-slate-400 border-r border-slate-200 dark:border-slate-700 text-xs">
                    {habit.goalDays}d
                  </td>

                  {/* Summary Progress Bar & % */}
                  <td className="py-2 px-3 border-r border-slate-200 dark:border-slate-700">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            pct >= 80
                              ? 'bg-emerald-500'
                              : pct >= 50
                              ? 'bg-sky-500'
                              : 'bg-amber-500'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="font-serif font-black text-[11px] text-slate-800 dark:text-white w-9 text-right">
                        {pct}%
                      </span>
                    </div>
                  </td>

                  {/* Summary Achieved Count */}
                  <td className="py-2 px-2 text-center font-bold text-slate-700 dark:text-slate-300 border-r border-slate-200 dark:border-slate-700 text-xs">
                    {doneCount}
                  </td>

                  {/* Action: Delete */}
                  <td className="py-2 px-1 text-center">
                    <button
                      onClick={() => onDeleteHabit(habit.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 transition rounded"
                      title="Delete habit"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add Habit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-serif font-bold text-slate-800 dark:text-white mb-2">
              Add New Habit
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">
              Build your consistency routine with visual progress tracking
            </p>

            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Habit Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Read 20 pages of book"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Emoji Icon
                  </label>
                  <input
                    type="text"
                    value={newEmoji}
                    onChange={(e) => setNewEmoji(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Monthly Goal (Days)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max={daysInMonth}
                    value={newGoal}
                    onChange={(e) => setNewGoal(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Category
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as HabitCategory)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 capitalize"
                >
                  <option value="wellness">Wellness 🧘</option>
                  <option value="focus">Focus & Deep Work 💻</option>
                  <option value="health">Health & Nutrition 🥗</option>
                  <option value="learning">Learning & Books 📖</option>
                  <option value="routine">Routine & Home 🌅</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-semibold rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm"
                >
                  Create Habit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
