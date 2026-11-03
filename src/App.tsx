import React, { useState, useEffect, useMemo } from 'react';
import { Habit, MonthData, UserProfile, UserStats } from './types';
import { 
  getDaysInMonth, 
  getWeekMetaList, 
  MONTH_NAMES 
} from './utils/calendar';
import { 
  loadHabits, 
  saveHabits, 
  loadMonthData, 
  saveMonthData, 
  loadUserStats, 
  saveUserStats, 
  exportMonthToCSV,
  exportBackupJSON,
  HABIT_TEMPLATES
} from './utils/storage';
import { 
  loadCurrentUser, 
  saveCurrentUser, 
  logoutUser, 
  DEFAULT_USER 
} from './utils/auth';
import { 
  playPop, 
  playUncheck, 
  playDayCompleteFanfare, 
  playLevelUpSound,
  setSoundEnabled, 
  isSoundEnabled 
} from './utils/sound';
import { 
  triggerMiniConfetti, 
  triggerFullDayConfetti, 
  triggerMilestoneStars 
} from './utils/confetti';

import { Header } from './components/Header';
import { MetricCards } from './components/MetricCards';
import { VisualCharts } from './components/VisualCharts';
import { TopHabitsCard } from './components/TopHabitsCard';
import { HabitSpreadsheet } from './components/HabitSpreadsheet';
import { TodayFocusModal } from './components/TodayFocusModal';
import { AiCoachWidget } from './components/AiCoachWidget';
import { AuthModal } from './components/AuthModal';
import { PricingModal } from './components/PricingModal';
import { ShieldCheck, RefreshCw, Sparkles, Heart } from 'lucide-react';

export const App: React.FC = () => {
  const todayDate = new Date();
  const [currentYear, setCurrentYear] = useState<number>(todayDate.getFullYear());
  const [currentMonth, setCurrentMonth] = useState<number>(todayDate.getMonth());

  // Persistent user session
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => loadCurrentUser());

  // Modals state
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isPricingOpen, setIsPricingOpen] = useState<boolean>(false);
  const [isTodayFocusOpen, setIsTodayFocusOpen] = useState<boolean>(false);

  // Habits & Month data (Clean, user-customized)
  const [habits, setHabits] = useState<Habit[]>(() => loadHabits());
  const [monthData, setMonthData] = useState<MonthData>(() => 
    loadMonthData(todayDate.getFullYear(), todayDate.getMonth())
  );
  const [stats, setStats] = useState<UserStats>(() => loadUserStats());
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());

  // Sync month changes
  useEffect(() => {
    const data = loadMonthData(currentYear, currentMonth);
    setMonthData(data);
  }, [currentYear, currentMonth]);

  // Save changes to LocalStorage
  useEffect(() => {
    saveHabits(habits);
  }, [habits]);

  useEffect(() => {
    saveMonthData(monthData);
  }, [monthData]);

  useEffect(() => {
    saveUserStats(stats);
  }, [stats]);

  useEffect(() => {
    saveCurrentUser(currentUser);
  }, [currentUser]);

  // Calendar calculations
  const daysInMonth = useMemo(() => getDaysInMonth(currentYear, currentMonth), [currentYear, currentMonth]);
  const weekMetas = useMemo(() => getWeekMetaList(daysInMonth), [daysInMonth]);

  const isCurrentCalendarMonth = 
    todayDate.getFullYear() === currentYear && todayDate.getMonth() === currentMonth;
  const todayDay = isCurrentCalendarMonth ? todayDate.getDate() : null;

  // Monthly Metrics & Analytics calculations
  const {
    totalCompleted,
    totalPossible,
    completionPercentage,
    dailyRates,
    weeklyRates,
    weeklyCounts,
    rankedHabits,
  } = useMemo(() => {
    const completions = monthData.completions;
    const habitCount = habits.length;
    const possible = habitCount * daysInMonth;

    let completedTotal = 0;
    const dRates: number[] = [];

    for (let d = 1; d <= daysInMonth; d++) {
      let dCount = 0;
      habits.forEach((h) => {
        if (completions[`${h.id}_${d}`]) {
          dCount++;
          completedTotal++;
        }
      });
      dRates.push(habitCount > 0 ? (dCount / habitCount) * 100 : 0);
    }

    const wRates: number[] = [];
    const wCounts: { completed: number; total: number }[] = [];

    weekMetas.forEach((w) => {
      let wDone = 0;
      const wPossible = habitCount * w.days.length;
      w.days.forEach((d) => {
        habits.forEach((h) => {
          if (completions[`${h.id}_${d}`]) wDone++;
        });
      });
      wCounts.push({ completed: wDone, total: wPossible });
      wRates.push(wPossible > 0 ? (wDone / wPossible) * 100 : 0);
    });

    const ranked = habits.map((h) => {
      let done = 0;
      for (let d = 1; d <= daysInMonth; d++) {
        if (completions[`${h.id}_${d}`]) done++;
      }
      const goal = h.goalDays || daysInMonth;
      const pct = goal > 0 ? (done / goal) * 100 : 0;
      return {
        habit: h,
        achievedCount: done,
        goalDays: goal,
        percentage: pct,
      };
    });
    ranked.sort((a, b) => b.percentage - a.percentage);

    const overallPct = possible > 0 ? (completedTotal / possible) * 100 : 0;

    return {
      totalCompleted: completedTotal,
      totalPossible: possible,
      completionPercentage: overallPct,
      dailyRates: dRates,
      weeklyRates: wRates,
      weeklyCounts: wCounts,
      rankedHabits: ranked,
    };
  }, [habits, monthData, daysInMonth, weekMetas]);

  // Cell Toggle Handler
  const handleToggleCell = (habitId: string, day: number, clientX?: number, clientY?: number) => {
    const key = `${habitId}_${day}`;
    const wasChecked = !!monthData.completions[key];
    const willBeChecked = !wasChecked;

    const nextCompletions = {
      ...monthData.completions,
      [key]: willBeChecked,
    };

    setMonthData({
      ...monthData,
      completions: nextCompletions,
    });

    if (willBeChecked) {
      playPop();
      triggerMiniConfetti(clientX, clientY);

      // Award XP
      const xpGain = 15;
      const nextXP = stats.xp + xpGain;
      const oldLevel = stats.level;
      const nextLevel = Math.floor(nextXP / 500) + 1;

      if (nextLevel > oldLevel) {
        playLevelUpSound();
        triggerMilestoneStars();
      }

      // Check if all habits for this specific day are now checked
      let allDoneToday = true;
      habits.forEach((h) => {
        const k = `${h.id}_${day}`;
        const val = h.id === habitId ? true : !!nextCompletions[k];
        if (!val) allDoneToday = false;
      });

      if (allDoneToday) {
        playDayCompleteFanfare();
        triggerFullDayConfetti();
      }

      setStats({
        ...stats,
        xp: nextXP,
        level: nextLevel,
        currentStreak: stats.currentStreak + 1,
        bestStreak: Math.max(stats.bestStreak, stats.currentStreak + 1),
      });
    } else {
      playUncheck();
      setStats({
        ...stats,
        xp: Math.max(0, stats.xp - 15),
      });
    }
  };

  // Add Custom Habit
  const handleAddHabit = (newHabit: Omit<Habit, 'id' | 'createdAt'>) => {
    const habit: Habit = {
      ...newHabit,
      id: `h_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setHabits([...habits, habit]);
  };

  // Delete Habit
  const handleDeleteHabit = (id: string) => {
    if (confirm('Are you sure you want to remove this habit?')) {
      setHabits(habits.filter((h) => h.id !== id));
    }
  };

  // Load Curated Starter Template
  const handleLoadTemplate = (templateName: string) => {
    const template = HABIT_TEMPLATES[templateName];
    if (!template) return;

    const newItems: Habit[] = template.map((item, idx) => ({
      ...item,
      id: `h_tpl_${Date.now()}_${idx}`,
      createdAt: new Date().toISOString(),
    }));

    setHabits(newItems);
  };

  // Month navigation
  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleJumpToday = () => {
    setCurrentYear(todayDate.getFullYear());
    setCurrentMonth(todayDate.getMonth());
  };

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  };

  const handleExportCSV = () => {
    exportMonthToCSV(
      currentYear,
      MONTH_NAMES[currentMonth],
      habits,
      monthData.completions,
      daysInMonth
    );
  };

  const handleResetMonth = () => {
    if (confirm(`Reset all habit checkmarks for ${MONTH_NAMES[currentMonth]} ${currentYear}?`)) {
      setMonthData({
        ...monthData,
        completions: {},
      });
    }
  };

  const handleLogout = () => {
    logoutUser();
    setCurrentUser({
      id: `usr_${Date.now()}`,
      name: 'Guest User',
      email: 'guest@mrd.app',
      avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Guest',
      isPro: false,
      plan: 'free_trial',
      planPrice: '₹20/month',
    });
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 bg-[#FAFBF8] text-slate-800 transition-colors duration-300">
      <div className="max-w-[1360px] mx-auto">
        {/* Top Header & Navigation */}
        <Header
          currentYear={currentYear}
          currentMonth={currentMonth}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
          onMonthChange={setCurrentMonth}
          onYearChange={setCurrentYear}
          onJumpToday={handleJumpToday}
          soundEnabled={soundOn}
          onToggleSound={handleToggleSound}
          onOpenTodayFocus={() => setIsTodayFocusOpen(true)}
          onExportCSV={handleExportCSV}
          onResetMonth={handleResetMonth}
          currentUser={currentUser}
          onOpenAuth={() => setIsAuthOpen(true)}
          onOpenPricing={() => setIsPricingOpen(true)}
          onLogout={handleLogout}
        />

        {/* 4 Pastel Metric KPI Cards */}
        <MetricCards
          completionPercentage={completionPercentage}
          totalCompleted={totalCompleted}
          totalPossible={totalPossible}
          stats={stats}
        />

        {/* Mr D AI Behavioral Coach Banner */}
        <AiCoachWidget
          completionPercentage={completionPercentage}
          habits={habits}
          rankedHabits={rankedHabits}
        />

        {/* Visual Analytics & Top Habits Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <VisualCharts
              daysInMonth={daysInMonth}
              dailyRates={dailyRates}
              weekMetas={weekMetas}
              weeklyRates={weeklyRates}
              weeklyCounts={weeklyCounts}
            />
          </div>
          <div className="lg:col-span-1">
            <TopHabitsCard rankedHabits={rankedHabits} />
          </div>
        </div>

        {/* The Core Spreadsheet Matrix in Mix of Pastels */}
        <div className="mb-8">
          <HabitSpreadsheet
            currentYear={currentYear}
            currentMonth={currentMonth}
            daysInMonth={daysInMonth}
            todayDay={todayDay}
            habits={habits}
            completions={monthData.completions}
            weekMetas={weekMetas}
            onToggleCell={handleToggleCell}
            onAddHabit={handleAddHabit}
            onDeleteHabit={handleDeleteHabit}
            onLoadTemplate={handleLoadTemplate}
          />
        </div>

        {/* Bottom Professional Footer with ₹20/mo SaaS notice & reusability */}
        <footer className="mt-8 pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 font-medium text-slate-600">
              <RefreshCw className="w-3.5 h-3.5 text-emerald-500" /> Re-use Over & Over Every Month
            </span>
            <span className="flex items-center gap-1.5 font-medium text-slate-600">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-500" /> 100% Private Local-First Storage
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => exportBackupJSON(habits, monthData, stats)}
              className="text-xs font-semibold text-slate-700 hover:text-rose-500 transition"
            >
              Export JSON Backup
            </button>
            <span>•</span>
            <span className="font-semibold text-slate-700">Mr D Pro • ₹20 / month</span>
            <span>•</span>
            <span>By Jahnavi Lalitha</span>
          </div>
        </footer>

        {/* ADHD Today Focus Drawer / Modal */}
        <TodayFocusModal
          isOpen={isTodayFocusOpen}
          onClose={() => setIsTodayFocusOpen(false)}
          habits={habits}
          todayDay={todayDay || 1}
          monthName={MONTH_NAMES[currentMonth]}
          year={currentYear}
          completions={monthData.completions}
          onToggleCell={handleToggleCell}
        />

        {/* User Login & Registration Modal */}
        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          onLoginSuccess={(user) => setCurrentUser(user)}
        />

        {/* ₹20/month Pro Subscription Modal */}
        <PricingModal
          isOpen={isPricingOpen}
          onClose={() => setIsPricingOpen(false)}
          currentUser={currentUser}
          onUpgradeSuccess={(user) => setCurrentUser(user)}
        />
      </div>
    </div>
  );
};
