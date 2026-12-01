import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { RemoteCheaplyService } from '../../root/apis/cheaply/remote.cheaply.api.service';
import { ApiActivity } from '../../root/apis/cheaply/dto/api-activity';
import { ApiOffer } from '../../root/apis/cheaply/dto/api-offer';
import { ApiBidResult } from '../../root/apis/cheaply/dto/api-bid-result';

/** Keeps the user's bid history; bids completed during this session are prepended locally. */
@Injectable({ providedIn: 'root' })
export class ActivityService {

  private readonly _activity = new BehaviorSubject<ApiActivity[]>(null);
  readonly activity$ = this._activity.asObservable();

  constructor(private readonly _remote: RemoteCheaplyService) {
    this._remote.user.activity().subscribe(list => {
      this._activity.next([...(this._activity.value ?? []), ...list]);
    });
  }

  addBid(offer: ApiOffer, result: ApiBidResult) {
    const entry: ApiActivity = {
      id: result.bidId,
      offerTitle: offer.title,
      address: `${offer.address}, ${offer.city}`,
      categoryId: offer.categoryId,
      icon: offer.icon,
      playedAt: new Date().toISOString(),
      drawDate: result.drawDate,
      ticketNumber: result.ticketNumber,
      status: 'PENDING'
    };
    this._activity.next([entry, ...(this._activity.value ?? [])]);
  }

}
