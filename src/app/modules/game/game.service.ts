import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, forkJoin, Subject, takeUntil } from 'rxjs';
import { RemoteCheaplyService } from '../../root/apis/cheaply/remote.cheaply.api.service';
import { ApiGame, ApiPoint, ApiRoundReveal } from '../../root/apis/cheaply/dto/api-game';
import { ApiOffer } from '../../root/apis/cheaply/dto/api-offer';
import { ApiBidResult } from '../../root/apis/cheaply/dto/api-bid-result';
import { ActivityService } from '../../shared/services/activity.service';

export type GameStage = 'loading' | 'intro' | 'playing' | 'submitting' | 'done' | 'error';

export interface GameState {
  stage: GameStage;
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

  load(offerId: string) {
    this._state.next(INITIAL_STATE);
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

  /** Locks in the current guess and reveals the round. */
  submitGuess() {
    const { game, offer, roundIndex, marker, checking, reveal } = this.state;
    if (!marker || checking || reveal) {
      return;
    }
    this._patch({ checking: true });
    this._remote.game.guess({ offerId: offer.id, gameId: game.id, roundId: game.rounds[roundIndex].id, ...marker })
      .pipe(takeUntil(this._destroy))
      .subscribe({
        next: result => this._patch({ checking: false, reveal: result }),
        error: () => this._patch({ checking: false })
      });
  }

  /** After the reveal: next photo, or place the bid after the last one. */
  next() {
    if (!this.state.reveal) {
      return;
    }
    if (this.isLastRound) {
      this._complete();
      return;
    }
    this._patch({ roundIndex: this.state.roundIndex + 1, marker: null, reveal: null });
  }

  private _complete() {
    const { game, offer } = this.state;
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
