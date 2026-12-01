import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatRippleModule } from '@angular/material/core';
import { routePaths } from '../app-routing.module';

interface NavItem {
  label: string;
  icon: string;
  link: string;
  exact: boolean;
}

@Component({
  selector: 'app-bottom-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MatIconModule, MatRippleModule],
  templateUrl: './bottom-nav.component.html',
  styleUrls: ['./bottom-nav.component.scss']
})
export class BottomNavComponent {

  readonly items: NavItem[] = [
    { label: 'Home', icon: 'home', link: '/', exact: true },
    { label: 'Activity', icon: 'confirmation_number', link: '/' + routePaths.activity, exact: false },
    { label: 'Account', icon: 'person', link: '/' + routePaths.account, exact: false },
    { label: 'About', icon: 'info', link: '/' + routePaths.about, exact: false }
  ];

}
