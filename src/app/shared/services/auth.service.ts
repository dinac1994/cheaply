import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, tap } from 'rxjs';
import { AuthRemoteControllerService } from '../../root/apis/cheaply/remote-controllers/auth.remote-controller.service';
import { GuessStoreService, isUserId } from './guess-store.service';
import { ApiAuthProvider, ApiAuthSession, ApiLoginRequest, ApiRegisterRequest } from '../../root/apis/cheaply/dto/api-auth';

const STORAGE_KEY = 'cheaply.session';

/** Holds the signed-in session. Persisted in localStorage so a refresh keeps the user signed in. */
@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly _session = new BehaviorSubject<ApiAuthSession | null>(this._restore());

  readonly session$ = this._session.asObservable();
  readonly user$ = this.session$.pipe(map(s => s?.user ?? null));

  // Injects the controller directly (not RemoteCheaplyService) so other controllers can depend on AuthService.
  constructor(
    private readonly _authRemote: AuthRemoteControllerService,
    private readonly _guessStore: GuessStoreService
  ) {}

  get isLoggedIn() {
    return !!this._session.value;
  }

  get currentUser() {
    return this._session.value?.user ?? null;
  }

  login(request: ApiLoginRequest, remember = true) {
    return this._store(this._authRemote.login(request), remember);
  }

  register(request: ApiRegisterRequest) {
    return this._store(this._authRemote.register(request), true);
  }

  loginWithProvider(provider: Exclude<ApiAuthProvider, 'email'>) {
    return this._store(this._authRemote.loginWithProvider(provider), true);
  }

  logout() {
    // GDPR-friendly default: signing out removes the locally stored game guesses.
    this._guessStore.clear();
    this._write(null, true);
    this._session.next(null);
  }

  private _store(request$: Observable<ApiAuthSession>, remember: boolean) {
    return request$.pipe(tap(session => {
      this._write(session, remember);
      this._session.next(session);
    }));
  }

  private _restore(): ApiAuthSession | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) ?? sessionStorage.getItem(STORAGE_KEY);
      const session = raw ? JSON.parse(raw) as ApiAuthSession : null;
      // Sessions from older builds have no (or a non-numeric) user id - sign in again.
      return isUserId(session?.user?.id) && new Date(session.expiresAt) > new Date() ? session : null;
    } catch {
      return null;
    }
  }

  private _write(session: ApiAuthSession | null, remember: boolean) {
    try {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
      if (session) {
        (remember ? localStorage : sessionStorage).setItem(STORAGE_KEY, JSON.stringify(session));
      }
    } catch {
      // Storage unavailable (private mode) - the session simply lives in memory.
    }
  }

}
