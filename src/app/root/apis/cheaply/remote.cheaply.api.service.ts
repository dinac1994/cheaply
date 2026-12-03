import { Injectable } from '@angular/core';
import { CategoryRemoteControllerService } from './remote-controllers/category.remote-controller.service';
import { OfferRemoteControllerService } from './remote-controllers/offer.remote-controller.service';
import { GameRemoteControllerService } from './remote-controllers/game.remote-controller.service';
import { NotificationRemoteControllerService } from './remote-controllers/notification.remote-controller.service';
import { AuthRemoteControllerService } from './remote-controllers/auth.remote-controller.service';
import { UserRemoteControllerService } from './remote-controllers/user.remote-controller.service';

@Injectable({ providedIn: 'root' })
export class RemoteCheaplyService {

  constructor(
    public readonly category: CategoryRemoteControllerService,
    public readonly offer: OfferRemoteControllerService,
    public readonly game: GameRemoteControllerService,
    public readonly notification: NotificationRemoteControllerService,
    public readonly user: UserRemoteControllerService,
    public readonly auth: AuthRemoteControllerService
  ) {}

}
