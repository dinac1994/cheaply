import { Injectable } from '@angular/core';
import { CheaplyApiService } from '../cheaply.api.service';
import { ConfigService } from '../../../../shared/services/config.service';
import { ApiUser } from '../dto/api-user';
import { ApiActivity } from '../dto/api-activity';
import { ApiWinner } from '../dto/api-winner';
import { mockResponse } from '../mocks/mock-response';
import { RECENT_WINNERS_MOCK, USER_MOCK } from '../mocks/user.mock';
import { ACTIVITY_MOCK } from '../mocks/activity.mock';

@Injectable({ providedIn: 'root' })
export class UserRemoteControllerService {

  private readonly _endpoint = 'user';

  constructor(
    private readonly _apiService: CheaplyApiService,
    private readonly _configService: ConfigService
  ) {}

  me() {
    if (this._configService.config.useMocks) {
      return mockResponse<ApiUser>(USER_MOCK, 200);
    }
    return this._apiService.get<ApiUser>([this._endpoint, 'me'].join('/'));
  }

  activity() {
    if (this._configService.config.useMocks) {
      return mockResponse<ApiActivity[]>(ACTIVITY_MOCK);
    }
    return this._apiService.get<ApiActivity[]>([this._endpoint, 'me', 'activity'].join('/'));
  }

  recentWinners() {
    if (this._configService.config.useMocks) {
      return mockResponse<ApiWinner[]>(RECENT_WINNERS_MOCK);
    }
    return this._apiService.get<ApiWinner[]>('winners/recent');
  }

}
