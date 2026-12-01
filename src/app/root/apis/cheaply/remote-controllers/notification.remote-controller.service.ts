import { Injectable } from '@angular/core';
import { CheaplyApiService } from '../cheaply.api.service';
import { ConfigService } from '../../../../shared/services/config.service';
import { ApiNotification } from '../dto/api-notification';
import { mockResponse } from '../mocks/mock-response';
import { NOTIFICATIONS_MOCK } from '../mocks/notifications.mock';

@Injectable({ providedIn: 'root' })
export class NotificationRemoteControllerService {

  private readonly _endpoint = 'notification';

  constructor(
    private readonly _apiService: CheaplyApiService,
    private readonly _configService: ConfigService
  ) {}

  getAll() {
    if (this._configService.config.useMocks) {
      return mockResponse<ApiNotification[]>(NOTIFICATIONS_MOCK, 200);
    }
    return this._apiService.get<ApiNotification[]>(this._endpoint);
  }

  markAsRead(id: string) {
    if (this._configService.config.useMocks) {
      return mockResponse<void>(undefined, 100);
    }
    return this._apiService.put<void>([this._endpoint, id, 'read'].join('/'));
  }

}
