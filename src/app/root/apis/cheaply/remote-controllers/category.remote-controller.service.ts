import { Injectable } from '@angular/core';
import { CheaplyApiService } from '../cheaply.api.service';
import { ConfigService } from '../../../../shared/services/config.service';
import { ApiCategory } from '../dto/api-category';
import { mockResponse } from '../mocks/mock-response';
import { CATEGORIES_MOCK } from '../mocks/offers.mock';

@Injectable({ providedIn: 'root' })
export class CategoryRemoteControllerService {

  private readonly _endpoint = 'category';

  constructor(
    private readonly _apiService: CheaplyApiService,
    private readonly _configService: ConfigService
  ) {}

  getAll() {
    if (this._configService.config.useMocks) {
      return mockResponse<ApiCategory[]>(CATEGORIES_MOCK);
    }
    return this._apiService.get<ApiCategory[]>(this._endpoint);
  }

}
