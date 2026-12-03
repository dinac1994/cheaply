import { Injectable } from '@angular/core';
import { CheaplyApiService } from '../cheaply.api.service';
import { ConfigService } from '../../../../shared/services/config.service';
import { AuthService } from '../../../../shared/services/auth.service';
import { GuessStoreService, round3, StoredEntry } from '../../../../shared/services/guess-store.service';
import { compareScores, decidingRule, distancePx } from '../../../../shared/utils/scoring';
import { ApiGame, ApiGameResults, ApiGameRound, ApiPlayer, ApiPoint, ApiRoundReveal } from '../dto/api-game';
import { ApiGuessRequest } from '../dto/api-guess-request';
import { ApiBidResult } from '../dto/api-bid-result';
import { mockResponse } from '../mocks/mock-response';
import { BALL_POSITIONS_MOCK, GAME_ROUNDS_MOCK, SIMULATED_PLAYERS_MOCK, SimulatedPlayer, YOU_COLOR } from '../mocks/game.mock';
import { OFFERS_MOCK } from '../mocks/offers.mock';

const random = (min: number, max: number) => min + Math.random() * (max - min);

/** Simulated games are stored apart from real ones, so they never mix. */
const simulationKey = (offerId: string) => `simulation:${offerId}`;

@Injectable({ providedIn: 'root' })
export class GameRemoteControllerService {

  private readonly _endpoint = 'game';

  constructor(
    private readonly _apiService: CheaplyApiService,
    private readonly _configService: ConfigService,
    private readonly _authService: AuthService,
    private readonly _guessStore: GuessStoreService
  ) {}

  start(offerId: string) {
    if (this._configService.config.useMocks) {
      return mockResponse<ApiGame>({ id: `game-${Date.now()}`, offerId, rounds: GAME_ROUNDS_MOCK }, 1400);
    }
    return this._apiService.post<ApiGame>([this._endpoint, 'start'].join('/'), { offerId });
  }

  /** Regular game: submits one round's guess. Nothing about the ball or other players is revealed. */
  guess(request: ApiGuessRequest) {
    if (this._configService.config.useMocks) {
      const roundIndex = GAME_ROUNDS_MOCK.findIndex(r => r.id === request.roundId);
      this._guessStore.saveGuess(request.offerId, this._authService.currentUser.id, roundIndex, request.x, request.y);
      return mockResponse<{ accepted: boolean }>({ accepted: true }, 450);
    }
    return this._apiService.post<{ accepted: boolean }>([this._endpoint, request.gameId, 'guess'].join('/'), request);
  }

  /** Simulated game: submits one round's guess; the answer reveals the ball and everybody's guesses for that round. */
  simulateGuess(request: ApiGuessRequest) {
    if (this._configService.config.useMocks) {
      return mockResponse<ApiRoundReveal>(this._mockSimulatedGuess(request), 700);
    }
    return this._apiService.post<ApiRoundReveal>(['simulation', request.gameId, 'guess'].join('/'), request);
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

  /** Simulated game: scores every complete entry and picks the winner. */
  simulationResults(offerId: string) {
    if (this._configService.config.useMocks) {
      return mockResponse<ApiGameResults>(this._mockResults(offerId), 600);
    }
    return this._apiService.get<ApiGameResults>(['simulation', 'offer', offerId, 'results'].join('/'));
  }

  // Mock backend ---------------------------------------------------------------------------------------------

  private _mockSimulatedGuess({ offerId, roundId, x, y }: ApiGuessRequest): ApiRoundReveal {
    const roundIndex = GAME_ROUNDS_MOCK.findIndex(r => r.id === roundId);
    const round = GAME_ROUNDS_MOCK[roundIndex];
    const ball = BALL_POSITIONS_MOCK[roundId];
    const userId = this._authService.currentUser.id;

    const yours: ApiPoint = { x: round3(x), y: round3(y) };
    this._guessStore.saveGuess(simulationKey(offerId), userId, roundIndex, yours.x, yours.y);
    const yourDistance = distancePx(yours, ball, round);

    const guesses = [{ ...this._player(userId), ...yours, distancePx: yourDistance }];
    // Regular bots first, then the winner - who has to beat the user and every bot on this photo.
    const bots = [...SIMULATED_PLAYERS_MOCK].sort((a, b) => Number(!!a.winner) - Number(!!b.winner));
    for (const bot of bots) {
      const toBeat = Math.min(...guesses.map(g => g.distancePx));
      const point = this._simulate(bot, round, ball, toBeat);
      this._guessStore.saveGuess(simulationKey(offerId), bot.userId, roundIndex, point.x, point.y);
      guesses.push({ ...this._player(bot.userId), ...point, distancePx: distancePx(point, ball, round) });
    }
    // Keep the stored order stable for display: you first, then the bots as configured.
    const order = [userId, ...SIMULATED_PLAYERS_MOCK.map(b => b.userId)];
    guesses.sort((a, b) => order.indexOf(a.userId) - order.indexOf(b.userId));
    return { roundId, ball, guesses };
  }

  /** A believable guess for a simulated player. The "winner" bot always lands closer than `toBeat` (the best guess so far). */
  private _simulate(bot: SimulatedPlayer, round: ApiGameRound, ball: ApiPoint, toBeat: number): ApiPoint {
    const target = bot.winner
      ? toBeat * random(0.45, 0.8)
      : random(bot.minPx, bot.maxPx);

    for (let attempt = 0; attempt < 40; attempt++) {
      const angle = random(0, Math.PI * 2);
      const point = {
        x: round3(ball.x + Math.cos(angle) * target / round.width),
        y: round3(ball.y + Math.sin(angle) * target / round.height)
      };
      const inside = point.x >= 0.01 && point.x <= 0.99 && point.y >= 0.01 && point.y <= 0.99;
      if (inside && (!bot.winner || distancePx(point, ball, round) < toBeat)) {
        return point;
      }
    }
    return { ...ball }; // the winner nails it if nothing else fits (e.g. a pixel-perfect guess)
  }

  private _mockResults(offerId: string): ApiGameResults {
    const rounds = GAME_ROUNDS_MOCK.map(r => ({ ...r, ball: BALL_POSITIONS_MOCK[r.id] }));
    const complete = this._guessStore.entries(simulationKey(offerId))
      .map((entry, order) => ({ entry, order }))
      .filter(({ entry }) => entry.guesses.filter(Boolean).length === rounds.length);

    const scored = complete.map(({ entry, order }) => {
      const guesses = entry.guesses.map(([gx, gy]) => ({ x: gx, y: gy }));
      const distances = guesses.map((g, i) => distancePx(g, rounds[i].ball, rounds[i]));
      return { entry, order, guesses, distances, total: distances.reduce((a, b) => a + b, 0) };
    }).sort(compareScores);

    return {
      offerId,
      rounds,
      standings: scored.map((s, i) => ({
        ...this._player(s.entry.userId),
        rank: i + 1,
        guesses: s.guesses,
        distances: s.distances,
        total: s.total
      })),
      winnerUserId: scored[0]?.entry.userId ?? null,
      decidedBy: decidingRule(scored[0], scored[1])
    };
  }

  /** Joins a stored userId with its public profile (in a real backend: the users table). */
  private _player(userId: StoredEntry['userId']): ApiPlayer {
    const me = this._authService.currentUser;
    if (userId === me?.id) {
      return { userId, username: me.username, color: YOU_COLOR, isYou: true };
    }
    const bot = SIMULATED_PLAYERS_MOCK.find(b => b.userId === userId);
    return bot
      ? { userId, username: bot.username, color: bot.color, isYou: false }
      : { userId, username: `player_${userId}`, color: '#94a3b8', isYou: false };
  }

}
