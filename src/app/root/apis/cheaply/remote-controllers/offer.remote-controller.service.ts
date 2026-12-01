import { Injectable } from '@angular/core';
import { CheaplyApiService } from '../cheaply.api.service';
import { ConfigService } from '../../../../shared/services/config.service';
import { ApiCategoryId } from '../dto/api-category';
import { ApiOffer } from '../dto/api-offer';
import { mockResponse } from '../mocks/mock-response';
import { OFFERS_MOCK } from '../mocks/offers.mock';

@Injectable({ providedIn: 'root' })
export class OfferRemoteControllerService {

  private readonly _endpoint = 'offer';

  constructor(
    private readonly _apiService: CheaplyApiService,
    private readonly _configService: ConfigService
  ) {}

  getByCategory(categoryId: ApiCategoryId) {
    if (this._configService.config.useMocks) {
      return mockResponse<ApiOffer[]>(OFFERS_MOCK.filter(o => o.categoryId === categoryId), 450);
    }
    return this._apiService.get<ApiOffer[]>(this._endpoint, { categoryId });
  }

  getById(id: string) {
    if (this._configService.config.useMocks) {
      return mockResponse<ApiOffer>(OFFERS_MOCK.find(o => o.id === id) ?? null);
    }
    return this._apiService.get<ApiOffer>([this._endpoint, id].join('/'));
  }

  /** Offers whose draw is closest - shown on the home screen */
  getEndingSoon(limit = 6) {
    if (this._configService.config.useMocks) {
      const sorted = [...OFFERS_MOCK].sort((a, b) => a.drawDate.localeCompare(b.drawDate));
      return mockResponse<ApiOffer[]>(sorted.slice(0, limit));
    }
    return this._apiService.get<ApiOffer[]>([this._endpoint, 'ending-soon'].join('/'), { limit });
  }

  getFeatured() {
    if (this._configService.config.useMocks) {
      return mockResponse<ApiOffer>(OFFERS_MOCK.find(o => o.id === 'vil-1'));
    }
    return this._apiService.get<ApiOffer>([this._endpoint, 'featured'].join('/'));
  }

}
