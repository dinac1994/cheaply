import { Component } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BehaviorSubject, combineLatest, map } from 'rxjs';
import { ActivityService } from '../../shared/services/activity.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { NotificationBellComponent } from '../../shared/components/notification-bell/notification-bell.component';
import { OrdinalDatePipe } from '../../shared/utils/ordinal-date.pipe';
import { RelativeDrawPipe } from '../../shared/utils/relative-draw.pipe';
import { ApiBidStatus } from '../../root/apis/cheaply/dto/api-activity';

type ActivityFilter = 'ALL' | ApiBidStatus;

@Component({
  selector: 'app-activity',
  standalone: true,
  imports: [
    AsyncPipe, DatePipe, MatIconModule, MatButtonToggleModule, MatProgressSpinnerModule,
    PageHeaderComponent, NotificationBellComponent, OrdinalDatePipe, RelativeDrawPipe
  ],
  templateUrl: './activity.component.html',
  styleUrls: ['./activity.component.scss']
})
export class ActivityComponent {

  readonly filter$ = new BehaviorSubject<ActivityFilter>('ALL');

  readonly vm$ = combineLatest([this._activityService.activity$, this.filter$]).pipe(
    map(([list, filter]) => list && ({
      items: filter === 'ALL' ? list : list.filter(a => a.status === filter),
      pending: list.filter(a => a.status === 'PENDING').length,
      total: list.length,
      spent: list.length
    }))
  );

  constructor(private readonly _activityService: ActivityService) {}

}
