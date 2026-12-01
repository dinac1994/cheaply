import { Component } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatRippleModule } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { NotificationsService } from '../../shared/services/notifications.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { WinnerDialogComponent } from '../../shared/components/winner-dialog/winner-dialog.component';
import { ApiNotification } from '../../root/apis/cheaply/dto/api-notification';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [AsyncPipe, DatePipe, MatIconModule, MatRippleModule, MatProgressSpinnerModule, PageHeaderComponent],
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.scss']
})
export class NotificationsComponent {

  readonly notifications$ = this._notificationsService.notifications$;
  readonly unreadCount$ = this._notificationsService.unreadCount$;

  constructor(
    private readonly _notificationsService: NotificationsService,
    private readonly _dialog: MatDialog
  ) {}

  open(notification: ApiNotification) {
    this._notificationsService.markAsRead(notification.id);
    this._dialog.open(WinnerDialogComponent, { data: notification });
  }

}
