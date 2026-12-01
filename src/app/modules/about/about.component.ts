import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [MatIconModule, MatExpansionModule, PageHeaderComponent],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {

  readonly faq = [
    {
      q: 'How does Cheaply work?',
      a: 'Pick a prize, play a short skill game where you guess where the ball is on three photos, and your 1 € bid enters the jackpot draw for that prize.'
    },
    {
      q: 'How is the winner chosen?',
      a: 'When the draw date arrives, one winner is selected from all completed bids for that prize. Every completed game equals one ticket.'
    },
    {
      q: 'Can I play more than once?',
      a: 'Yes. Each completed game is a separate 1 € bid, so more plays mean more tickets in the draw.'
    },
    {
      q: 'How will I know if I won?',
      a: 'You get a notification for every draw you took part in, with the name of the winner and the prize.'
    }
  ];

}
