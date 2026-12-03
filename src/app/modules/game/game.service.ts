import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, forkJoin, Subject, takeUntil } from 'rxjs';
import { RemoteCheaplyService } from '../../root/apis/cheaply/remote.cheaply.api.service';
import { ApiGame, ApiPoint, ApiRoundReveal } from '../../root/apis/cheaply/dto/api-game';
import { ApiOffer } from '../../root/apis/cheaply/dto/api-offer';
import { ApiBidResult } from '../../root/apis/cheaply/dto/api-bid-result';
import { ActivityService } from '../../shared/services/activity.service';

export type GameStage = 'loading' | 'intro' | 'playing' | 'submitting' | 'done' | 'error';

/** regular = real 1 € bid, guesses stay secret; simulation = free, against 4 simulated players, guesses revealed */
export type GameMode = 'regular' | 'simulation';

export interface GameState {
  stage: GameStage;
  mode: GameMode;
  offer: ApiOffer;
  game: ApiGame;
  roundIndex: number;
  /** The user's current (still adjustable) guess */
  marker: ApiPoint;
  /** Guess sent, waiting for the reveal */
  checking: boolean;
  /** Ball position + everybody's guesses, once the round's guess has been submitted */
  reveal: ApiRoundReveal;
  result: ApiBidResult;
}

const INITIAL_STATE: GameState = {
  stage: 'loading',
  mode: 'regular',
  offer: null,
  game: null,
  roundIndex: 0,
  marker: null,
  checking: false,
  reveal: null,
  result: null
};

@Injectable()
export class GameService implements OnDestroy {

  private readonly _destroy = new Subject<void>();
  private readonly _state = new BehaviorSubject<GameState>(INITIAL_STATE);

  readonly state$ = this._state.asObservable();

  get state() {
    return this._state.value;
  }

  get isLastRound() {
    const { game, roundIndex } = this.state;
    return roundIndex >= game.rounds.length - 1;
  }

  constructor(
    private readonly _remote: RemoteCheaplyService,
    private readonly _activityService: ActivityService
  ) {}

  load(offerId: string, mode: GameMode) {
    this._state.next({ ...INITIAL_STATE, mode });
    forkJoin({
      offer: this._remote.offer.getById(offerId),
      game: this._remote.game.start(offerId)
    }).pipe(takeUntil(this._destroy)).subscribe({
      next: ({ offer, game }) => this._patch({ offer, game, stage: offer ? 'intro' : 'error' }),
      error: () => this._patch({ stage: 'error' })
    });
  }

  start() {
    this._patch({ stage: 'playing', roundIndex: 0, marker: null, reveal: null, checking: false });
  }

  /** Places or moves the guess. x / y are relative (0..1) to the image. */
  place(x: number, y: number) {
    const { stage, checking, reveal } = this.state;
    if (stage !== 'playing' || checking || reveal) {
      return;
    }
    this._patch({ marker: { x, y } });
  }

  /**
   * Locks in the current guess.
   * Regular game: goes straight on to the next photo. Simulation: reveals the ball and the other players' guesses first.
   */
  submitGuess() {
    const { game, offer, roundIndex, marker, checking, reveal, mode } = this.state;
    if (!marker || checking || reveal) {
      return;
    }
    this._patch({ checking: true });
    const request = { offerId: offer.id, gameId: game.id, roundId: game.rounds[roundIndex].id, ...marker };

    if (mode === 'simulation') {
      this._remote.game.simulateGuess(request).pipe(takeUntil(this._destroy)).subscribe({
        next: result => this._patch({ checking: false, reveal: result }),
        error: () => this._patch({ checking: false })
      });
      return;
    }
    this._remote.game.guess(request).pipe(takeUntil(this._destroy)).subscribe({
      next: () => {
        this._patch({ checking: false });
        this._advance();
      },
      error: () => this._patch({ checking: false })
    });
  }

  /** Simulation, after the reveal: next photo, or finish after the last one. */
  next() {
    if (!this.state.reveal) {
      return;
    }
    this._advance();
  }

  private _advance() {
    if (this.isLastRound) {
      this._complete();
      return;
    }
    this._patch({ roundIndex: this.state.roundIndex + 1, marker: null, reveal: null });
  }

  private _complete() {
    const { game, offer, mode } = this.state;
    if (mode === 'simulation') {
      this._patch({ stage: 'done' }); // practice only - no bid is placed
      return;
    }
    this._patch({ stage: 'submitting' });
    this._remote.game.complete(game.id, offer.id).pipe(takeUntil(this._destroy)).subscribe(result => {
      this._activityService.addBid(offer, result);
      this._patch({ stage: 'done', result });
    });
  }

  private _patch(partial: Partial<GameState>) {
    this._state.next({ ...this.state, ...partial });
  }

  ngOnDestroy() {
    this._destroy.next();
    this._destroy.complete();
  }

}
