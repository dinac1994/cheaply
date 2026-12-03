import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './modules/home/home.component';
import { OffersComponent } from './modules/offers/offers.component';
import { GameComponent } from './modules/game/game.component';
import { ActivityComponent } from './modules/activity/activity.component';
import { AccountComponent } from './modules/account/account.component';
import { AboutComponent } from './modules/about/about.component';
import { NotificationsComponent } from './modules/notifications/notifications.component';
import { GameResultsComponent } from './modules/game-results/game-results.component';
import { LoginComponent } from './modules/login/login.component';
import { authGuard, guestGuard } from './root/guards/auth.guard';

export const routePaths = {
  home: '',
  login: 'login',
  category: 'category',
  play: 'play',
  simulate: 'simulate',
  activity: 'activity',
  account: 'account',
  about: 'about',
  notifications: 'notifications'
} as const;

/** Route data flag - hides the bottom pill navigation (e.g. while playing). */
export interface AppRouteData {
  hideNav?: boolean;
  /** Game routes: 'simulation' plays against simulated players and reveals their guesses */
  mode?: 'regular' | 'simulation';
}

const routes: Routes = [
  { path: routePaths.login, component: LoginComponent, canActivate: [guestGuard], data: { hideNav: true } as AppRouteData },
  {
    path: '',
    canActivateChild: [authGuard],
    children: [
      { path: routePaths.home, component: HomeComponent, pathMatch: 'full' },
      { path: [routePaths.category, ':categoryId'].join('/'), component: OffersComponent },
      { path: [routePaths.play, ':offerId'].join('/'), component: GameComponent, data: { hideNav: true, mode: 'regular' } as AppRouteData },
      { path: [routePaths.simulate, ':offerId'].join('/'), component: GameComponent, data: { hideNav: true, mode: 'simulation' } as AppRouteData },
      { path: [routePaths.simulate, ':offerId', 'results'].join('/'), component: GameResultsComponent },
      { path: routePaths.activity, component: ActivityComponent },
      { path: routePaths.account, component: AccountComponent },
      { path: routePaths.about, component: AboutComponent },
      { path: routePaths.notifications, component: NotificationsComponent }
    ]
  },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    scrollPositionRestoration: 'top',
    bindToComponentInputs: true,
    // Hash URLs (/#/category/apartments) so the app works on static hosting such as GitHub Pages,
    // under any sub-path, without server-side fallback rules.
    useHash: true
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
