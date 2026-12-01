import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { RemoteCheaplyService } from '../../root/apis/cheaply/remote.cheaply.api.service';
import { ApiNotification } from '../../root/apis/cheaply/dto/api-notification';

@Injectable({ providedIn: 'root' })
export class NotificationsService {

  private readonly _notifications = new BehaviorSubject<ApiNotification[]>(null);

  readonly notifications$ = this._notifications.asObservable();
  readonly unreadCount$ = this.notifications$.pipe(
    map(list => (list ?? []).filter(n => !n.read).length)
  );

  constructor(private readonly _remote: RemoteCheaplyService) {
    this.load();
  }

  load() {
    this._remote.notification.getAll().subscribe(list => this._notifications.next(list));
  }

  markAsRead(id: string) {
    const list = this._notifications.value ?? [];
    this._notifications.next(list.map(n => n.id === id ? { ...n, read: true } : n));
    this._remote.notification.markAsRead(id).subscribe();
  }

}
