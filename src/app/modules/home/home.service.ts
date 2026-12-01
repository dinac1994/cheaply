import { Injectable } from '@angular/core';
import { combineLatest, map, shareReplay } from 'rxjs';
import { RemoteCheaplyService } from '../../root/apis/cheaply/remote.cheaply.api.service';

@Injectable()
export class HomeService {

  readonly vm$ = combineLatest({
    user: this._remote.user.me(),
    categories: this._remote.category.getAll(),
    featured: this._remote.offer.getFeatured(),
    endingSoon: this._remote.offer.getEndingSoon(6),
    winners: this._remote.user.recentWinners()
  }).pipe(
    map(vm => ({ ...vm, greeting: this._greeting() })),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  constructor(private readonly _remote: RemoteCheaplyService) {}

  private _greeting() {
    const hour = new Date().getHours();
    if (hour < 12) {
      return 'Good morning';
    }
    if (hour < 18) {
      return 'Good afternoon';
    }
    return 'Good evening';
  }

}
