import { UserProfile } from '../types';

export interface RegisteredAccount {
  name: string;
  email: string;
  password: string;
  registeredAt: string;
}

const REGISTERED_USERS_KEY = 'pantrychef_registered_users';
const ACTIVE_SESSION_KEY = 'pantrychef_active_session';

// Get registered users from localStorage
export function getRegisteredUsers(): RegisteredAccount[] {
  try {
    const raw = localStorage.getItem(REGISTERED_USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// Register a new user
export function registerUser(newAccount: {
  name: string;
  email: string;
  password: string;
}): { success: boolean; message: string } {
  const users = getRegisteredUsers();
  const normalizedEmail = newAccount.email.trim().toLowerCase();

  const existing = users.find((u) => u.email.trim().toLowerCase() === normalizedEmail);
  if (existing) {
    return {
      success: false,
      message: 'An account with this email address already exists. Please log in.',
    };
  }

  const accountToSave: RegisteredAccount = {
    name: newAccount.name.trim() || 'Home Chef',
    email: normalizedEmail,
    password: newAccount.password,
    registeredAt: new Date().toISOString(),
  };

  const updatedUsers = [...users, accountToSave];
  try {
    localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(updatedUsers));
  } catch (e) {
    console.warn('LocalStorage save failed', e);
  }

  return {
    success: true,
    message: 'Account created successfully! Please log in to continue.',
  };
}

export type AuthResult =
  | { success: true; user: UserProfile }
  | { success: false; code: 'USER_NOT_FOUND' | 'WRONG_PASSWORD' | 'INVALID_INPUT'; message: string };

// Authenticate user during login
export function authenticateUser(credentials: {
  email: string;
  password: string;
}): AuthResult {
  const emailNorm = credentials.email.trim().toLowerCase();
  const password = credentials.password;

  if (!emailNorm || !password) {
    return {
      success: false,
      code: 'INVALID_INPUT',
      message: 'Please enter both your email address and password.',
    };
  }

  const users = getRegisteredUsers();
  const matchingUser = users.find((u) => u.email.trim().toLowerCase() === emailNorm);

  if (!matchingUser) {
    return {
      success: false,
      code: 'USER_NOT_FOUND',
      message: 'Account not found. Please sign up first.',
    };
  }

  if (matchingUser.password !== password) {
    return {
      success: false,
      code: 'WRONG_PASSWORD',
      message: 'Incorrect password. Please try again.',
    };
  }

  const userProfile: UserProfile = {
    name: matchingUser.name,
    email: matchingUser.email,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
  };

  saveActiveSession(userProfile);

  return {
    success: true,
    user: userProfile,
  };
}

// Active session helpers
export function saveActiveSession(user: UserProfile) {
  try {
    localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(user));
  } catch (e) {
    console.warn('Failed to save session', e);
  }
}

export function getActiveSession(): UserProfile | null {
  try {
    const raw = localStorage.getItem(ACTIVE_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearActiveSession() {
  try {
    localStorage.removeItem(ACTIVE_SESSION_KEY);
  } catch (e) {
    console.warn('Failed to clear session', e);
  }
}
