import { Component } from '@angular/core';
import { AsyncPipe, DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatRippleModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { HomeService } from './home.service';
import { NotificationBellComponent } from '../../shared/components/notification-bell/notification-bell.component';
import { RelativeDrawPipe } from '../../shared/utils/relative-draw.pipe';
import { routePaths } from '../../app-routing.module';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    AsyncPipe, DatePipe, DecimalPipe, RouterLink,
    MatCardModule, MatIconModule, MatButtonModule, MatRippleModule, MatProgressSpinnerModule,
    NotificationBellComponent, RelativeDrawPipe
  ],
  providers: [HomeService],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {

  readonly vm$ = this._homeService.vm$;
  readonly routePaths = routePaths;

  readonly steps = [
    { icon: 'touch_app', title: 'Play', text: '3 quick rounds' },
    { icon: 'euro', title: 'Bid 1 €', text: 'Enter the jackpot' },
    { icon: 'emoji_events', title: 'Win', text: 'We draw a winner' }
  ];

  constructor(private readonly _homeService: HomeService) {}

}
