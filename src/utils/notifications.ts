// Push Notification Registration & Scheduling for Mr D PWA

export const registerServiceWorker = async (): Promise<ServiceWorkerRegistration | null> => {
  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.register('/sw.js');
      console.log('[Mr D] Service Worker registered:', reg.scope);
      return reg;
    } catch (err) {
      console.error('[Mr D] Service Worker registration failed:', err);
    }
  }
  return null;
};

export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!('Notification' in window)) return false;

  if (Notification.permission === 'granted') return true;

  if (Notification.permission !== 'denied') {
    const result = await Notification.requestPermission();
    return result === 'granted';
  }

  return false;
};

export const showLocalNotification = (title: string, body: string) => {
  if (Notification.permission !== 'granted') return;

  try {
    new Notification(title, {
      body,
      icon: 'https://api.dicebear.com/7.x/shapes/svg?seed=MrD&backgroundColor=ffd5dc',
      badge: 'https://api.dicebear.com/7.x/shapes/svg?seed=MrD&backgroundColor=ffd5dc',
      tag: 'mrd-reminder',
    });
  } catch {
    // Fallback: use service worker registration
    navigator.serviceWorker?.ready?.then((reg) => {
      reg.showNotification(title, {
        body,
        icon: 'https://api.dicebear.com/7.x/shapes/svg?seed=MrD&backgroundColor=ffd5dc',
        tag: 'mrd-reminder',
      });
    });
  }
};

// Schedule daily reminder notification (morning 8am & evening 9pm)
let morningTimer: ReturnType<typeof setTimeout> | null = null;
let eveningTimer: ReturnType<typeof setTimeout> | null = null;

const msUntilNextOccurrence = (targetHour: number): number => {
  const now = new Date();
  const target = new Date(now);
  target.setHours(targetHour, 0, 0, 0);
  if (target.getTime() <= now.getTime()) {
    target.setDate(target.getDate() + 1);
  }
  return target.getTime() - now.getTime();
};

export const scheduleDailyReminders = () => {
  // Clear any existing timers
  if (morningTimer) clearTimeout(morningTimer);
  if (eveningTimer) clearTimeout(eveningTimer);

  const scheduleMorning = () => {
    const delay = msUntilNextOccurrence(8);
    morningTimer = setTimeout(() => {
      showLocalNotification(
        '☀️ Good Morning from Mr D!',
        'Start your day strong — open your habit tracker and check off your first routine!'
      );
      scheduleMorning(); // Re-schedule for the next day
    }, delay);
  };

  const scheduleEvening = () => {
    const delay = msUntilNextOccurrence(21);
    eveningTimer = setTimeout(() => {
      showLocalNotification(
        '🌙 Evening Reflection Time',
        "How was your day? Write today's diary entry and complete any remaining habits before bed."
      );
      scheduleEvening(); // Re-schedule for the next day
    }, delay);
  };

  scheduleMorning();
  scheduleEvening();
};

export const sendWelcomeNotification = () => {
  setTimeout(() => {
    showLocalNotification(
      '🎉 Welcome to Mr D!',
      'Your pastel productivity workspace is ready. Start by adding your first habit!'
    );
  }, 3000);
};
