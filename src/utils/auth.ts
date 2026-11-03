import { UserProfile } from '../types';

const USER_SESSION_KEY = 'mrd_user_session_v1';
const USERS_DB_KEY = 'mrd_registered_users_v1';

export const DEFAULT_USER: UserProfile = {
  id: 'usr_jahnavi',
  name: 'Jahnavi Lalitha',
  email: 'jannu15006@gmail.com',
  avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Jahnavi&backgroundColor=ffd5dc,d1d4f9,b6e3f4',
  isPro: true,
  plan: 'pro_monthly',
  planPrice: '₹20/month',
  subscribedDate: '2026-11-01',
};

export const loadCurrentUser = (): UserProfile => {
  try {
    const raw = localStorage.getItem(USER_SESSION_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Failed to load user session', err);
  }
  // Initialize with default demo user session
  saveCurrentUser(DEFAULT_USER);
  return DEFAULT_USER;
};

export const saveCurrentUser = (user: UserProfile) => {
  try {
    localStorage.setItem(USER_SESSION_KEY, JSON.stringify(user));
  } catch (err) {
    console.error('Failed to save user session', err);
  }
};

export const upgradeUserToPro = (user: UserProfile): UserProfile => {
  const upgraded: UserProfile = {
    ...user,
    isPro: true,
    plan: 'pro_monthly',
    planPrice: '₹20/month',
    subscribedDate: new Date().toISOString().split('T')[0],
  };
  saveCurrentUser(upgraded);
  return upgraded;
};

export const logoutUser = () => {
  localStorage.removeItem(USER_SESSION_KEY);
};

export const loginWithCredentials = (email: string, name?: string): UserProfile => {
  const user: UserProfile = {
    id: `usr_${Date.now()}`,
    name: name || email.split('@')[0],
    email: email,
    avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(name || email)}&backgroundColor=ffd5dc,d1d4f9,b6e3f4`,
    isPro: false,
    plan: 'free_trial',
    planPrice: '₹20/month',
  };
  saveCurrentUser(user);
  return user;
};
