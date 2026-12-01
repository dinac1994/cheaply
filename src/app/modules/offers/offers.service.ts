import { Injectable } from '@angular/core';
import { FormControl } from '@angular/forms';
import { BehaviorSubject, combineLatest, debounceTime, filter, map, shareReplay, startWith, switchMap } from 'rxjs';
import { RemoteCheaplyService } from '../../root/apis/cheaply/remote.cheaply.api.service';
import { ApiCategoryId } from '../../root/apis/cheaply/dto/api-category';
import { ApiOffer } from '../../root/apis/cheaply/dto/api-offer';

export type OfferSort = 'nearest' | 'ending' | 'value';

@Injectable()
export class OffersService {

  readonly searchControl = new FormControl<string>('');
  readonly sortSubject = new BehaviorSubject<OfferSort>('nearest');
  private readonly _categoryId = new BehaviorSubject<ApiCategoryId>(null);

  readonly category$ = this._categoryId.pipe(
    filter(Boolean),
    switchMap(id => this._remote.category.getAll().pipe(map(list => list.find(c => c.id === id)))),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  /** null while loading */
  private readonly _offers$ = this._categoryId.pipe(
    filter(Boolean),
    switchMap(id => this._remote.offer.getByCategory(id).pipe(startWith(null as ApiOffer[]))),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  readonly offers$ = combineLatest([
    this._offers$,
    this.searchControl.valueChanges.pipe(startWith(''), debounceTime(150)),
    this.sortSubject
  ]).pipe(
    map(([offers, search, sort]) => {
      if (!offers) {
        return null;
      }
      const term = (search ?? '').trim().toLowerCase();
      const filtered = term
        ? offers.filter(o => [o.address, o.city, o.title].some(v => v.toLowerCase().includes(term)))
        : offers;
      return [...filtered].sort(this._sorter(sort));
    })
  );

  constructor(private readonly _remote: RemoteCheaplyService) {}

  setCategory(id: ApiCategoryId) {
    this.searchControl.setValue('', { emitEvent: true });
    this._categoryId.next(id);
  }

  clearSearch() {
    this.searchControl.setValue('');
  }

  private _sorter(sort: OfferSort) {
    switch (sort) {
      case 'ending':
        return (a: ApiOffer, b: ApiOffer) => a.drawDate.localeCompare(b.drawDate);
      case 'value':
        return (a: ApiOffer, b: ApiOffer) => b.marketValue - a.marketValue;
      default:
        return (a: ApiOffer, b: ApiOffer) => a.distanceKm - b.distanceKm;
    }
  }

}
