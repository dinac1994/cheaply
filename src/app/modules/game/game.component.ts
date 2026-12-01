import { Component, Input } from '@angular/core';
import { AsyncPipe, DecimalPipe } from '@angular/common';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { GameService } from './game.service';
import { OrdinalDatePipe } from '../../shared/utils/ordinal-date.pipe';
import { ApiCategoryId } from '../../root/apis/cheaply/dto/api-category';
import { ApiGameRound } from '../../root/apis/cheaply/dto/api-game';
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
export class GameComponent {

  /** Bound from the :offerId route param */
  @Input() set offerId(id: string) {
    this._gameService.load(id);
  }

  readonly state$ = this._gameService.state$;

  /** round id -> true when the real photo failed to load and the placeholder is used */
  readonly failedImages: Record<string, boolean> = {};

  readonly instructions = [
    { icon: 'image_search', title: 'Study the photo', text: 'Athletes in action – but the ball has been removed.' },
    { icon: 'touch_app', title: 'Tap where the ball is', text: 'Put your finger exactly where you think the ball should be.' },
    { icon: 'repeat', title: 'Three rounds', text: 'Complete all three photos to lock in your 1 € bid.' }
  ];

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

  onTap(event: PointerEvent, target: HTMLElement) {
    const rect = target.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    this._gameService.guess(Math.min(1, Math.max(0, x)), Math.min(1, Math.max(0, y)));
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
