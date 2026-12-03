import { Component, Input, OnChanges } from '@angular/core';
import { AsyncPipe, DecimalPipe } from '@angular/common';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { GameMode, GameService } from './game.service';
import { OrdinalDatePipe } from '../../shared/utils/ordinal-date.pipe';
import { ApiCategoryId } from '../../root/apis/cheaply/dto/api-category';
import { ApiGameRound, ApiRoundReveal } from '../../root/apis/cheaply/dto/api-game';
import { routePaths } from '../../app-routing.module';

const PRIZE_NOUN: Record<ApiCategoryId, string> = {
  apartments: 'apartment',
  villas: 'villa',
  cars: 'car',
  market: 'prize'
};

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [AsyncPipe, DecimalPipe, MatIconModule, MatButtonModule, MatProgressSpinnerModule, OrdinalDatePipe],
  providers: [GameService],
  templateUrl: './game.component.html',
  styleUrls: ['./game.component.scss']
})
export class GameComponent implements OnChanges {

  /** Bound from the :offerId route param */
  @Input() offerId: string;

  /** Bound from the route data: 'simulation' (Home > Simulate game) or 'regular' (Play button) */
  @Input() mode: GameMode = 'regular';

  /** True while the ball is being dragged */
  dragging = false;

  readonly state$ = this._gameService.state$;

  /** round id -> true when the real photo failed to load and the placeholder is used */
  readonly failedImages: Record<string, boolean> = {};

  readonly instructions: Record<GameMode, { icon: string, title: string, text: string }[]> = {
    regular: [
      { icon: 'image_search', title: 'Study the photo', text: 'Athletes in action – but the ball has been removed.' },
      { icon: 'pan_tool_alt', title: 'Place the ball', text: 'Tap where you think it is. Missed? Drag it to the right spot, then hit Submit.' },
      { icon: 'repeat', title: 'Three rounds', text: 'Complete all three photos to lock in your 1 € bid.' }
    ],
    simulation: [
      { icon: 'image_search', title: 'Study the photo', text: 'Athletes in action – but the ball has been removed.' },
      { icon: 'pan_tool_alt', title: 'Place the ball', text: 'Tap where you think it is. Missed? Drag it to the right spot, then hit Submit.' },
      { icon: 'groups', title: 'See how others guessed', text: 'After each photo we reveal the ball and 4 simulated players’ guesses.' },
      { icon: 'emoji_events', title: 'Closest wins', text: 'The lowest total distance over all three photos wins.' }
    ]
  };

  readonly confetti = Array.from({ length: 36 }, (_, i) => ({
    left: (i * 97) % 100,
    delay: (i % 12) * 0.12,
    duration: 2.4 + (i % 5) * 0.35,
    color: ['#5b3df5', '#8b5cf6', '#10b981', '#ffd166', '#f43f5e', '#22d3ee'][i % 6],
    size: 6 + (i % 4) * 2
  }));

  constructor(
    private readonly _gameService: GameService,
    private readonly _router: Router
  ) {}

  ngOnChanges() {
    if (this.offerId) {
      this._gameService.load(this.offerId, this.mode ?? 'regular');
    }
  }

  prizeNoun(categoryId: ApiCategoryId) {
    return PRIZE_NOUN[categoryId] ?? 'prize';
  }

  imageSrc(round: ApiGameRound) {
    return this.failedImages[round.id] ? round.fallbackImageUrl : round.imageUrl;
  }

  /** round id -> width / height of the loaded photo; the stage takes this ratio so the whole photo is visible */
  readonly aspectRatios: Record<string, number> = {};

  onImageLoad(round: ApiGameRound, img: HTMLImageElement) {
    this.aspectRatios[round.id] = img.naturalWidth / img.naturalHeight;
  }

  onImageError(round: ApiGameRound) {
    this.failedImages[round.id] = true;
  }

  start() {
    this._gameService.start();
  }

  /** Tap places the ball; keeping the finger down (on the ball or anywhere on the photo) drags it. */
  onPointerDown(event: PointerEvent, stage: HTMLElement) {
    if (!event.isPrimary || event.button > 0) {
      return;
    }
    event.preventDefault();
    stage.setPointerCapture(event.pointerId);
    this.dragging = true;
    this._placeAt(event, stage);
  }

  onPointerMove(event: PointerEvent, stage: HTMLElement) {
    if (this.dragging) {
      this._placeAt(event, stage);
    }
  }

  onPointerUp(event: PointerEvent, stage: HTMLElement) {
    if (stage.hasPointerCapture(event.pointerId)) {
      stage.releasePointerCapture(event.pointerId);
    }
    this.dragging = false;
  }

  private _placeAt(event: PointerEvent, stage: HTMLElement) {
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    this._gameService.place(Math.min(1, Math.max(0, x)), Math.min(1, Math.max(0, y)));
  }

  submitGuess() {
    this._gameService.submitGuess();
  }

  next() {
    this._gameService.next();
  }

  get isLastRound() {
    return this._gameService.isLastRound;
  }

  /** Round guesses, closest first, for the legend under the photo */
  ranked(reveal: ApiRoundReveal) {
    return [...reveal.guesses].sort((a, b) => a.distancePx - b.distancePx);
  }

  yourDistance(reveal: ApiRoundReveal) {
    return reveal.guesses.find(g => g.isYou)?.distancePx ?? 0;
  }

  goToResults(offerId: string) {
    this._router.navigate(['/', routePaths.simulate, offerId, 'results']);
  }

  exit() {
    this._router.navigateByUrl('/');
  }

  goHome() {
    this._router.navigateByUrl('/');
  }

  goToActivity() {
    this._router.navigate(['/', routePaths.activity]);
  }

}
