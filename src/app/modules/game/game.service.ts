import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, forkJoin, Subject, switchMap, take, takeUntil, timer } from 'rxjs';
import { RemoteCheaplyService } from '../../root/apis/cheaply/remote.cheaply.api.service';
import { ApiGame } from '../../root/apis/cheaply/dto/api-game';
import { ApiOffer } from '../../root/apis/cheaply/dto/api-offer';
import { ApiBidResult } from '../../root/apis/cheaply/dto/api-bid-result';
import { ActivityService } from '../../shared/services/activity.service';

export type GameStage = 'loading' | 'intro' | 'playing' | 'submitting' | 'done' | 'error';

export interface GuessMarker {
  x: number;
  y: number;
}

export interface GameState {
  stage: GameStage;
  offer: ApiOffer;
  game: ApiGame;
  roundIndex: number;
  marker: GuessMarker;
  result: ApiBidResult;
}

const INITIAL_STATE: GameState = {
  stage: 'loading',
  offer: null,
  game: null,
  roundIndex: 0,
  marker: null,
  result: null
};

/** Pause after a tap, so the player sees where they guessed before the next photo appears. */
const NEXT_ROUND_DELAY_MS = 750;

@Injectable()
export class GameService implements OnDestroy {

  private readonly _destroy = new Subject<void>();
  private readonly _state = new BehaviorSubject<GameState>(INITIAL_STATE);

  readonly state$ = this._state.asObservable();

  get state() {
    return this._state.value;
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
    this._patch({ stage: 'playing', roundIndex: 0, marker: null });
  }

  /** x / y are relative (0..1) to the image */
  guess(x: number, y: number) {
    const { game, roundIndex, marker, stage } = this.state;
    if (stage !== 'playing' || marker) {
      return; // one guess per round
    }
    this._patch({ marker: { x, y } });

    this._remote.game.guess({ gameId: game.id, roundId: game.rounds[roundIndex].id, x, y }).pipe(
      switchMap(() => timer(NEXT_ROUND_DELAY_MS)),
      take(1),
      takeUntil(this._destroy)
    ).subscribe(() => {
      const isLast = roundIndex >= game.rounds.length - 1;
      if (isLast) {
        this._complete();
        return;
      }
      this._patch({ roundIndex: roundIndex + 1, marker: null });
    });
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
