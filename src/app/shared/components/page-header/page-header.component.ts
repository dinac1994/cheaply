import { Component, Input } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [MatIconModule, MatButtonModule],
  templateUrl: './page-header.component.html',
  styleUrls: ['./page-header.component.scss']
})
export class PageHeaderComponent {

  @Input() title: string;
  @Input() subtitle: string;
  @Input() showBack = true;
  /** Where to go if there is no history to go back to */
  @Input() fallbackUrl = '/';

  constructor(
    private readonly _location: Location,
    private readonly _router: Router
  ) {}

  back() {
    if (window.history.length > 1) {
      this._location.back();
      return;
    }
    this._router.navigateByUrl(this.fallbackUrl);
  }

}
