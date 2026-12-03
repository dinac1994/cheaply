export type ApiAuthProvider = 'email' | 'google' | 'apple' | 'facebook';

export interface ApiLoginRequest {
  email: string;
  password: string;
}

export interface ApiRegisterRequest extends ApiLoginRequest {
  fullName: string;
}

export interface ApiAuthUser {
  /** Pseudonymous 5-digit numeric id (sent as a string) - the only user reference stored with game guesses */
  id: string;
  username: string;
  fullName: string;
  email: string;
  provider: ApiAuthProvider;
}

export interface ApiAuthSession {
  token: string;
  expiresAt: string;
  user: ApiAuthUser;
}
