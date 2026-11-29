import React, { useState, useEffect, useMemo } from 'react';
import { Habit, MonthData, UserProfile, UserStats, ActiveTab } from './types';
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
  logoutUser 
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
import {
  registerServiceWorker,
  requestNotificationPermission,
  scheduleDailyReminders,
  sendWelcomeNotification,
} from './utils/notifications';

import { Header } from './components/Header';
import { MetricCards } from './components/MetricCards';
import { VisualCharts } from './components/VisualCharts';
import { TopHabitsCard } from './components/TopHabitsCard';
import { HabitSpreadsheet } from './components/HabitSpreadsheet';
import { TodayFocusModal } from './components/TodayFocusModal';
import { AiCoachWidget } from './components/AiCoachWidget';
import { AuthModal } from './components/AuthModal';
import { PricingModal } from './components/PricingModal';
import { LandingLoginPage } from './components/LandingLoginPage';
import { DailyDiaryPage } from './components/DailyDiaryPage';
import { VirtualGardenWidget } from './components/VirtualGardenWidget';
import { AmbientPlayer } from './components/AmbientPlayer';
import { StoryCardModal } from './components/StoryCardModal';
import { InstallPrompt } from './components/InstallPrompt';
import { 
  ShieldCheck, 
  RefreshCw, 
  BookHeart, 
  LayoutGrid, 
  Bell, 
  BellOff, 
  Share2 
} from 'lucide-react';

export const App: React.FC = () => {
  const todayDate = new Date();
  const [currentYear, setCurrentYear] = useState<number>(todayDate.getFullYear());
  const [currentMonth, setCurrentMonth] = useState<number>(todayDate.getMonth());

  // Auth & Session Gate
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const raw = localStorage.getItem('mrd_user_session_v1');
      if (raw) return JSON.parse(raw);
    } catch { /* ignore */ }
    return null; // No session = show login gate
  });
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(!!currentUser);

  // Modals
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isPricingOpen, setIsPricingOpen] = useState<boolean>(false);
  const [isTodayFocusOpen, setIsTodayFocusOpen] = useState<boolean>(false);
  const [isStoryCardOpen, setIsStoryCardOpen] = useState<boolean>(false);

  // Tab Navigation: Tracker or Diary
  const [activeTab, setActiveTab] = useState<ActiveTab>('tracker');

  // Data
  const [habits, setHabits] = useState<Habit[]>(() => loadHabits());
  const [monthData, setMonthData] = useState<MonthData>(() => 
    loadMonthData(todayDate.getFullYear(), todayDate.getMonth())
  );
  const [stats, setStats] = useState<UserStats>(() => loadUserStats());
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());
  const [notificationsOn, setNotificationsOn] = useState<boolean>(false);

  // PWA & Notifications bootstrap
  useEffect(() => {
    registerServiceWorker();
  }, []);

  // On login success
  const handleLoginSuccess = (user: UserProfile) => {
    saveCurrentUser(user);
    setCurrentUser(user);
    setIsLoggedIn(true);

    // Request notification permission & schedule
    requestNotificationPermission().then((granted) => {
      if (granted) {
        setNotificationsOn(true);
        scheduleDailyReminders();
        sendWelcomeNotification();
      }
    });
  };

  // If not logged in, show landing login page
  if (!isLoggedIn || !currentUser) {
    return <LandingLoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  // Strict Paywall: Lock entire app until ₹39 payment is confirmed
  if (!currentUser.isPro) {
    return (
      <PricingModal
        isOpen={true}
        canClose={false}
        currentUser={currentUser}
        onUpgradeSuccess={(upgraded) => {
          setCurrentUser(upgraded);
          saveCurrentUser(upgraded);
        }}
        onLogout={handleLogout}
      />
    );
  }

  // ─── Logged-in dashboard below ───

  // Sync month data on navigation
  useEffect(() => {
    const data = loadMonthData(currentYear, currentMonth);
    setMonthData(data);
  }, [currentYear, currentMonth]);

  useEffect(() => { saveHabits(habits); }, [habits]);
  useEffect(() => { saveMonthData(monthData); }, [monthData]);
  useEffect(() => { saveUserStats(stats); }, [stats]);
  useEffect(() => { saveCurrentUser(currentUser); }, [currentUser]);

  // Calendar calcs
  const daysInMonth = useMemo(() => getDaysInMonth(currentYear, currentMonth), [currentYear, currentMonth]);
  const weekMetas = useMemo(() => getWeekMetaList(daysInMonth), [daysInMonth]);
  const isCurrentCalendarMonth = todayDate.getFullYear() === currentYear && todayDate.getMonth() === currentMonth;
  const todayDay = isCurrentCalendarMonth ? todayDate.getDate() : null;

  // Metrics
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
        if (completions[`${h.id}_${d}`]) { dCount++; completedTotal++; }
      });
      dRates.push(habitCount > 0 ? (dCount / habitCount) * 100 : 0);
    }

    const wRates: number[] = [];
    const wCounts: { completed: number; total: number }[] = [];
    weekMetas.forEach((w) => {
      let wDone = 0;
      const wPossible = habitCount * w.days.length;
      w.days.forEach((d) => {
        habits.forEach((h) => { if (completions[`${h.id}_${d}`]) wDone++; });
      });
      wCounts.push({ completed: wDone, total: wPossible });
      wRates.push(wPossible > 0 ? (wDone / wPossible) * 100 : 0);
    });

    const ranked = habits.map((h) => {
      let done = 0;
      for (let d = 1; d <= daysInMonth; d++) { if (completions[`${h.id}_${d}`]) done++; }
      const goal = h.goalDays || daysInMonth;
      return { habit: h, achievedCount: done, goalDays: goal, percentage: goal > 0 ? (done / goal) * 100 : 0 };
    });
    ranked.sort((a, b) => b.percentage - a.percentage);

    return {
      totalCompleted: completedTotal,
      totalPossible: possible,
      completionPercentage: possible > 0 ? (completedTotal / possible) * 100 : 0,
      dailyRates: dRates,
      weeklyRates: wRates,
      weeklyCounts: wCounts,
      rankedHabits: ranked,
    };
  }, [habits, monthData, daysInMonth, weekMetas]);

  // Cell Toggle
  const handleToggleCell = (habitId: string, day: number, clientX?: number, clientY?: number) => {
    const key = `${habitId}_${day}`;
    const wasChecked = !!monthData.completions[key];
    const willBeChecked = !wasChecked;

    const nextCompletions = { ...monthData.completions, [key]: willBeChecked };
    setMonthData({ ...monthData, completions: nextCompletions });

    if (willBeChecked) {
      playPop();
      triggerMiniConfetti(clientX, clientY);
      const xpGain = 15;
      const nextXP = stats.xp + xpGain;
      const oldLevel = stats.level;
      const nextLevel = Math.floor(nextXP / 500) + 1;
      if (nextLevel > oldLevel) { playLevelUpSound(); triggerMilestoneStars(); }

      let allDoneToday = true;
      habits.forEach((h) => {
        const val = h.id === habitId ? true : !!nextCompletions[`${h.id}_${day}`];
        if (!val) allDoneToday = false;
      });
      if (allDoneToday) { playDayCompleteFanfare(); triggerFullDayConfetti(); }

      setStats({ ...stats, xp: nextXP, level: nextLevel, currentStreak: stats.currentStreak + 1, bestStreak: Math.max(stats.bestStreak, stats.currentStreak + 1) });
    } else {
      playUncheck();
      setStats({ ...stats, xp: Math.max(0, stats.xp - 15) });
    }
  };

  const handleAddHabit = (newHabit: Omit<Habit, 'id' | 'createdAt'>) => {
    setHabits([...habits, { ...newHabit, id: `h_${Date.now()}`, createdAt: new Date().toISOString() }]);
  };

  const handleDeleteHabit = (id: string) => {
    if (confirm('Remove this habit from tracking?')) setHabits(habits.filter((h) => h.id !== id));
  };

  const handleLoadTemplate = (templateName: string) => {
    const template = HABIT_TEMPLATES[templateName];
    if (!template) return;
    setHabits(template.map((item, idx) => ({ ...item, id: `h_tpl_${Date.now()}_${idx}`, createdAt: new Date().toISOString() })));
  };

  const handlePrevMonth = () => { if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(currentYear - 1); } else { setCurrentMonth(currentMonth - 1); } };
  const handleNextMonth = () => { if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(currentYear + 1); } else { setCurrentMonth(currentMonth + 1); } };
  const handleJumpToday = () => { setCurrentYear(todayDate.getFullYear()); setCurrentMonth(todayDate.getMonth()); };
  const handleToggleSound = () => { const next = !soundOn; setSoundOn(next); setSoundEnabled(next); };
  const handleExportCSV = () => { exportMonthToCSV(currentYear, MONTH_NAMES[currentMonth], habits, monthData.completions, daysInMonth); };
  const handleResetMonth = () => { if (confirm(`Reset all checkmarks for ${MONTH_NAMES[currentMonth]} ${currentYear}?`)) setMonthData({ ...monthData, completions: {} }); };

  const handleToggleNotifications = async () => {
    if (notificationsOn) {
      setNotificationsOn(false);
    } else {
      const granted = await requestNotificationPermission();
      if (granted) { setNotificationsOn(true); scheduleDailyReminders(); }
    }
  };

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
    setIsLoggedIn(false);
  };

  return (
    <div className="min-h-screen py-6 px-4 sm:px-6 lg:px-8 bg-[#FAFBF8] text-slate-800 transition-colors duration-300">
      <div className="max-w-[1360px] mx-auto">
        {/* Header */}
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

        {/* Tab Navigation: Tracker | Diary + Ambient Player + Notification Toggle + Story Card */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-1 bg-white rounded-2xl border border-slate-200/90 p-1 shadow-2xs text-xs font-semibold">
            <button
              onClick={() => setActiveTab('tracker')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl transition ${
                activeTab === 'tracker' ? 'bg-rose-100 text-rose-800 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Habit Tracker</span>
            </button>
            <button
              onClick={() => setActiveTab('diary')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl transition ${
                activeTab === 'diary' ? 'bg-rose-100 text-rose-800 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <BookHeart className="w-4 h-4" />
              <span>Daily Diary</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <AmbientPlayer isVisible={true} />

            <button
              onClick={handleToggleNotifications}
              className={`p-2 rounded-2xl border transition shadow-2xs ${
                notificationsOn
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  : 'bg-white border-slate-200 text-slate-400'
              }`}
              title={notificationsOn ? 'Daily reminders ON (8AM & 9PM)' : 'Enable daily reminders'}
            >
              {notificationsOn ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setIsStoryCardOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-2xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition shadow-2xs"
              title="Generate aesthetic Instagram / WhatsApp story card"
            >
              <Share2 className="w-4 h-4 text-rose-500" />
              <span className="hidden sm:inline">Story Card</span>
            </button>
          </div>
        </div>

        {/* ══════ TAB: HABIT TRACKER ══════ */}
        {activeTab === 'tracker' && (
          <>
            <MetricCards completionPercentage={completionPercentage} totalCompleted={totalCompleted} totalPossible={totalPossible} stats={stats} />

            <VirtualGardenWidget completionPercentage={completionPercentage} totalCompleted={totalCompleted} />

            <AiCoachWidget completionPercentage={completionPercentage} habits={habits} rankedHabits={rankedHabits} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <div className="lg:col-span-2">
                <VisualCharts daysInMonth={daysInMonth} dailyRates={dailyRates} weekMetas={weekMetas} weeklyRates={weeklyRates} weeklyCounts={weeklyCounts} />
              </div>
              <div className="lg:col-span-1">
                <TopHabitsCard rankedHabits={rankedHabits} />
              </div>
            </div>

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
          </>
        )}

        {/* ══════ TAB: DAILY DIARY ══════ */}
        {activeTab === 'diary' && (
          <DailyDiaryPage
            currentYear={currentYear}
            currentMonth={currentMonth}
            habits={habits}
            monthCompletions={monthData.completions}
            onTriggerConfetti={() => triggerMiniConfetti()}
          />
        )}

        {/* Footer */}
        <footer className="mt-8 pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5 font-medium text-slate-600">
              <RefreshCw className="w-3.5 h-3.5 text-emerald-500" /> Re-use Every Month
            </span>
            <span className="flex items-center gap-1.5 font-medium text-slate-600">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-500" /> 100% Private
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => exportBackupJSON(habits, monthData, stats)} className="text-xs font-semibold text-slate-700 hover:text-rose-500 transition">Export JSON Backup</button>
            <span>•</span>
            <span className="font-semibold text-slate-700">Mr D Pro • ₹39/month</span>
            <span>•</span>
            <span>By Jahnavi Lalitha</span>
          </div>
        </footer>

        {/* ── Modals ── */}
        <TodayFocusModal isOpen={isTodayFocusOpen} onClose={() => setIsTodayFocusOpen(false)} habits={habits} todayDay={todayDay || 1} monthName={MONTH_NAMES[currentMonth]} year={currentYear} completions={monthData.completions} onToggleCell={handleToggleCell} />
        <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} onLoginSuccess={(user) => { setCurrentUser(user); setIsLoggedIn(true); }} />
        <PricingModal isOpen={isPricingOpen} onClose={() => setIsPricingOpen(false)} currentUser={currentUser} onUpgradeSuccess={(user) => setCurrentUser(user)} />
        <StoryCardModal isOpen={isStoryCardOpen} onClose={() => setIsStoryCardOpen(false)} monthName={MONTH_NAMES[currentMonth]} year={currentYear} completionPercentage={completionPercentage} totalCompleted={totalCompleted} stats={stats} topHabits={habits} userName={currentUser.name} />

        {/* PWA Floating Install Banner */}
        <InstallPrompt />
      </div>
    </div>
  );
};
