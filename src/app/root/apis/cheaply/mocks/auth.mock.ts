import { ApiAuthProvider, ApiAuthSession, ApiAuthUser } from '../dto/api-auth';

/** Accounts "returned" by the social providers in demo mode. */
/**
 * Stable 5-digit id per email, so the same account keeps its guesses. Real users get 10000-89999;
 * 90000-99999 is reserved for the simulated players (see game.mock.ts), so they can never clash.
 */
export const userIdFromEmail = (email: string) => {
  let h = 2166136261;
  for (const ch of email.trim().toLowerCase()) {
    h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  }
  return String(10000 + (h % 80000));
};

export const SOCIAL_USERS_MOCK: Record<Exclude<ApiAuthProvider, 'email'>, ApiAuthUser> = {
  google: { id: userIdFromEmail('alex.horvat@gmail.com'), username: 'alex.horvat', fullName: 'Alex Horvat', email: 'alex.horvat@gmail.com', provider: 'google' },
  apple: { id: userIdFromEmail('alex.h@privaterelay.appleid.com'), username: 'alex.h', fullName: 'Alex Horvat', email: 'alex.h@privaterelay.appleid.com', provider: 'apple' },
  facebook: { id: userIdFromEmail('alex.horvat@facebook.com'), username: 'alexhorvat', fullName: 'Alex Horvat', email: 'alex.horvat@facebook.com', provider: 'facebook' }
};

/** Password that always fails in demo mode, so the error state can be shown. */
export const WRONG_PASSWORD_MOCK = 'wrongpass';

export const buildSessionMock = (user: ApiAuthUser): ApiAuthSession => ({
  token: 'mock.' + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2),
  expiresAt: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString(),
  user
});

/** "dino.drmic@mail.com" -> "Dino Drmic" */
export const nameFromEmail = (email: string) =>
  email.split('@')[0]
    .split(/[._\-+]+/)
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ') || 'Cheaply Player';
