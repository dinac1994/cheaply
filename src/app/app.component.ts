import { Component } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { AppRouteData } from './app-routing.module';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  readonly hideNav$ = this._router.events.pipe(
    filter(e => e instanceof NavigationEnd),
    startWith(null),
    map(() => {
      let route = this._route.snapshot;
      while (route.firstChild) {
        route = route.firstChild;
      }
      return !!(route.data as AppRouteData)?.hideNav;
    })
  );

  constructor(
    private readonly _router: Router,
    private readonly _route: ActivatedRoute
  ) {}

}
