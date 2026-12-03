import { Injectable } from '@angular/core';
import { delay, mergeMap, of, throwError } from 'rxjs';
import { CheaplyApiService } from '../cheaply.api.service';
import { ConfigService } from '../../../../shared/services/config.service';
import { ApiAuthProvider, ApiAuthSession, ApiLoginRequest, ApiRegisterRequest } from '../dto/api-auth';
import { mockResponse } from '../mocks/mock-response';
import { buildSessionMock, nameFromEmail, userIdFromEmail, SOCIAL_USERS_MOCK, WRONG_PASSWORD_MOCK } from '../mocks/auth.mock';

@Injectable({ providedIn: 'root' })
export class AuthRemoteControllerService {

  private readonly _endpoint = 'auth';

  constructor(
    private readonly _apiService: CheaplyApiService,
    private readonly _configService: ConfigService
  ) {}

  login(request: ApiLoginRequest) {
    if (this._configService.config.useMocks) {
      if (request.password === WRONG_PASSWORD_MOCK) {
        return of(null).pipe(
          delay(900),
          mergeMap(() => throwError(() => new Error('The email or password you entered is incorrect.')))
        );
      }
      const email = request.email.trim().toLowerCase();
      return mockResponse<ApiAuthSession>(buildSessionMock({
        id: userIdFromEmail(email),
        username: email.split('@')[0],
        fullName: nameFromEmail(email),
        email,
        provider: 'email'
      }), 1100);
    }
    return this._apiService.post<ApiAuthSession>([this._endpoint, 'login'].join('/'), request);
  }

  register(request: ApiRegisterRequest) {
    if (this._configService.config.useMocks) {
      const email = request.email.trim().toLowerCase();
      return mockResponse<ApiAuthSession>(buildSessionMock({
        id: userIdFromEmail(email),
        username: email.split('@')[0],
        fullName: request.fullName.trim() || nameFromEmail(email),
        email,
        provider: 'email'
      }), 1300);
    }
    return this._apiService.post<ApiAuthSession>([this._endpoint, 'register'].join('/'), request);
  }

  /** Exchanges an OAuth result for a Cheaply session. In demo mode the provider round-trip is simulated. */
  loginWithProvider(provider: Exclude<ApiAuthProvider, 'email'>) {
    if (this._configService.config.useMocks) {
      return mockResponse<ApiAuthSession>(buildSessionMock(SOCIAL_USERS_MOCK[provider]), 1800);
    }
    return this._apiService.post<ApiAuthSession>([this._endpoint, 'oauth', provider].join('/'), {});
  }

}
