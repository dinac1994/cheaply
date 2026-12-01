import { Component, Input } from '@angular/core';
import { AsyncPipe, DecimalPipe } from '@angular/common';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { OfferSort, OffersService } from './offers.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { NotificationBellComponent } from '../../shared/components/notification-bell/notification-bell.component';
import { RelativeDrawPipe } from '../../shared/utils/relative-draw.pipe';
import { ApiCategoryId } from '../../root/apis/cheaply/dto/api-category';
import { ApiOffer } from '../../root/apis/cheaply/dto/api-offer';
import { routePaths } from '../../app-routing.module';

@Component({
  selector: 'app-offers',
  standalone: true,
  imports: [
    AsyncPipe, DecimalPipe, ReactiveFormsModule,
    MatCardModule, MatIconModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatChipsModule,
    MatProgressSpinnerModule,
    PageHeaderComponent, NotificationBellComponent, RelativeDrawPipe
  ],
  providers: [OffersService],
  templateUrl: './offers.component.html',
  styleUrls: ['./offers.component.scss']
})
export class OffersComponent {

  /** Bound from the :categoryId route param */
  @Input() set categoryId(id: ApiCategoryId) {
    this._offersService.setCategory(id);
  }

  readonly category$ = this._offersService.category$;
  readonly offers$ = this._offersService.offers$;
  readonly sort$ = this._offersService.sortSubject;
  readonly searchControl = this._offersService.searchControl;

  readonly sortOptions: { value: OfferSort, label: string, icon: string }[] = [
    { value: 'nearest', label: 'Nearest', icon: 'near_me' },
    { value: 'ending', label: 'Ending soon', icon: 'timer' },
    { value: 'value', label: 'Top value', icon: 'diamond' }
  ];

  readonly skeletons = [1, 2, 3, 4];

  constructor(
    private readonly _offersService: OffersService,
    private readonly _router: Router
  ) {}

  setSort(sort: OfferSort) {
    this._offersService.sortSubject.next(sort);
  }

  clearSearch() {
    this._offersService.clearSearch();
  }

  details(offer: ApiOffer) {
    // Intentionally left empty for the demo.
  }

  play(offer: ApiOffer) {
    this._router.navigate(['/', routePaths.play, offer.id]);
  }

}
