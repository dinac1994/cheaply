import { Injectable } from '@angular/core';
import { CheaplyApiService } from '../cheaply.api.service';
import { ConfigService } from '../../../../shared/services/config.service';
import { ApiGame } from '../dto/api-game';
import { ApiGuessRequest } from '../dto/api-guess-request';
import { ApiBidResult } from '../dto/api-bid-result';
import { mockResponse } from '../mocks/mock-response';
import { GAME_ROUNDS_MOCK } from '../mocks/game.mock';
import { OFFERS_MOCK } from '../mocks/offers.mock';

@Injectable({ providedIn: 'root' })
export class GameRemoteControllerService {

  private readonly _endpoint = 'game';

  constructor(
    private readonly _apiService: CheaplyApiService,
    private readonly _configService: ConfigService
  ) {}

  start(offerId: string) {
    if (this._configService.config.useMocks) {
      return mockResponse<ApiGame>({ id: `game-${Date.now()}`, offerId, rounds: GAME_ROUNDS_MOCK }, 1400);
    }
    return this._apiService.post<ApiGame>([this._endpoint, 'start'].join('/'), { offerId });
  }

  guess(request: ApiGuessRequest) {
    if (this._configService.config.useMocks) {
      return mockResponse<{ accepted: boolean }>({ accepted: true }, 150);
    }
    return this._apiService.post<{ accepted: boolean }>([this._endpoint, request.gameId, 'guess'].join('/'), request);
  }

  complete(gameId: string, offerId: string) {
    if (this._configService.config.useMocks) {
      const offer = OFFERS_MOCK.find(o => o.id === offerId);
      return mockResponse<ApiBidResult>({
        bidId: `bid-${Date.now()}`,
        offerId,
        amount: 1,
        currency: 'EUR',
        ticketNumber: `CH-${Math.floor(10000 + Math.random() * 89999)}`,
        drawDate: offer?.drawDate ?? '2026-12-31'
      }, 900);
    }
    return this._apiService.post<ApiBidResult>([this._endpoint, gameId, 'complete'].join('/'), {});
  }

}
