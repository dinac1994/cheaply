import { Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { NotificationsService } from '../../services/notifications.service';

@Component({
  selector: 'app-notification-bell',
  standalone: true,
  imports: [AsyncPipe, RouterLink, MatIconModule, MatBadgeModule, MatButtonModule],
  template: `
    @let count = (unreadCount$ | async) ?? 0;
    <button mat-icon-button class="bell" routerLink="/notifications" aria-label="Notifications"
            [class.has-unread]="count > 0">
      <mat-icon [matBadge]="count" [matBadgeHidden]="count === 0" matBadgeSize="medium" aria-hidden="false">
        notifications
      </mat-icon>
    </button>
  `,
  styleUrls: ['./notification-bell.component.scss']
})
export class NotificationBellComponent {
  readonly unreadCount$ = this._notificationsService.unreadCount$;

  constructor(private readonly _notificationsService: NotificationsService) {}
}
