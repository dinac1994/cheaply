import { Component, Input } from '@angular/core';
import { AsyncPipe, DecimalPipe } from '@angular/common';
import { Router } from '@angular/router';
import { combineLatest, map, Observable, ReplaySubject, switchMap } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RemoteCheaplyService } from '../../root/apis/cheaply/remote.cheaply.api.service';
import { ApiGameResults, ApiPlayerStanding } from '../../root/apis/cheaply/dto/api-game';
import { ApiOffer } from '../../root/apis/cheaply/dto/api-offer';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { OrdinalDatePipe } from '../../shared/utils/ordinal-date.pipe';
import { routePaths } from '../../app-routing.module';

interface RoundMath {
  sport: string;
  dx: number;
  dy: number;
  distance: number;
}

interface ResultsVm {
  offer: ApiOffer;
  results: ApiGameResults;
  winner: ApiPlayerStanding;
  you: ApiPlayerStanding;
}

/** Temporary demo page for the simulated game: shows how the winner is calculated from everybody's guesses. */
@Component({
  selector: 'app-game-results',
  standalone: true,
  imports: [AsyncPipe, DecimalPipe, MatIconModule, MatButtonModule, MatProgressSpinnerModule, PageHeaderComponent, OrdinalDatePipe],
  templateUrl: './game-results.component.html',
  styleUrls: ['./game-results.component.scss']
})
export class GameResultsComponent {

  private readonly _offerId = new ReplaySubject<string>(1);

  /** Bound from the :offerId route param */
  @Input() set offerId(id: string) {
    this._offerId.next(id);
  }

  readonly vm$: Observable<ResultsVm> = this._offerId.pipe(
    switchMap(id => combineLatest({
      offer: this._remote.offer.getById(id),
      results: this._remote.game.simulationResults(id)
    })),
    map(({ offer, results }) => ({
      offer,
      results,
      winner: results.standings[0] ?? null,
      you: results.standings.find(s => s.isYou) ?? null
    }))
  );

  /** userId -> calculation details expanded */
  readonly expanded: Record<string, boolean> = {};

  readonly rules = [
    { key: 'total', title: 'Lowest total distance wins', text: 'For every photo we measure how far the guess is from the real ball, then add up all three.' },
    { key: 'closest-single', title: 'Tie? Closest single guess', text: 'If two players have the same total, the one with the closest guess on any photo wins (then the 2nd closest, …).' },
    { key: 'submission-order', title: 'Still tied? First to play', text: 'If everything is identical, whoever submitted first wins.' }
  ];

  constructor(
    private readonly _remote: RemoteCheaplyService,
    private readonly _router: Router
  ) {}

  math(results: ApiGameResults, player: ApiPlayerStanding): RoundMath[] {
    return results.rounds.map((round, i) => ({
      sport: round.sport,
      dx: Math.abs(player.guesses[i].x - round.ball.x) * round.width,
      dy: Math.abs(player.guesses[i].y - round.ball.y) * round.height,
      distance: player.distances[i]
    }));
  }

  /** Short explanation shown under each player. */
  verdict(vm: ResultsVm, player: ApiPlayerStanding) {
    const { results, winner } = vm;
    if (player.userId === winner.userId) {
      switch (results.decidedBy) {
        case 'closest-single':
          return 'Tied on total distance, but had the closest single guess, so wins the tie-break.';
        case 'submission-order':
          return 'Identical distances to the runner-up, but submitted first.';
        default:
          return 'Lowest total distance of all players, so wins the draw.';
      }
    }
    const behind = player.total - winner.total;
    if (Math.round(behind * 100) === 0) {
      return 'Same total as the winner, but lost the tie-break.';
    }
    return `${Math.round(behind)} px further away than the winner in total.`;
  }

  toggle(userId: string) {
    this.expanded[userId] = !this.expanded[userId];
  }

  goHome() {
    this._router.navigateByUrl('/');
  }

  playAgain(offerId: string) {
    this._router.navigate(['/', routePaths.simulate, offerId]);
  }

}
