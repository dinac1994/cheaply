import { Component } from '@angular/core';
import { AsyncPipe, DatePipe, DecimalPipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatRippleModule } from '@angular/material/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RemoteCheaplyService } from '../../root/apis/cheaply/remote.cheaply.api.service';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [AsyncPipe, DatePipe, DecimalPipe, MatIconModule, MatRippleModule, MatSlideToggleModule, MatProgressSpinnerModule, PageHeaderComponent],
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.scss']
})
export class AccountComponent {

  readonly user$ = this._remote.user.me();

  readonly menu = [
    { icon: 'account_balance_wallet', label: 'Payment methods', hint: 'Visa •••• 4242' },
    { icon: 'receipt_long', label: 'Transaction history', hint: '' },
    { icon: 'lock', label: 'Privacy & security', hint: '' },
    { icon: 'language', label: 'Language', hint: 'English' },
    { icon: 'support_agent', label: 'Help & support', hint: '' }
  ];

  constructor(
    private readonly _remote: RemoteCheaplyService,
    private readonly _auth: AuthService,
    private readonly _router: Router
  ) {}

  signOut() {
    this._auth.logout();
    this._router.navigate(['/login'], { replaceUrl: true });
  }

}
