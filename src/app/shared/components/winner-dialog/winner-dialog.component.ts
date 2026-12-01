import { Component, Inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ApiNotification } from '../../../root/apis/cheaply/dto/api-notification';

@Component({
  selector: 'app-winner-dialog',
  standalone: true,
  imports: [DatePipe, MatDialogModule, MatIconModule, MatButtonModule],
  template: `
    <div class="hero">
      <div class="trophy"><mat-icon>emoji_events</mat-icon></div>
      <span class="eyebrow">Draw result · {{ data.createdAt | date: 'MMM d, y' }}</span>
      <h2>We have a winner!</h2>
    </div>

    <mat-dialog-content>
      <div class="winner-chip">
        <div class="avatar">{{ data.winnerUsername.charAt(0) }}</div>
        <div>
          <span class="label">Winner</span>
          <strong>{{ data.winnerUsername }}</strong>
        </div>
      </div>

      <div class="prize">
        <mat-icon>{{ data.icon }}</mat-icon>
        <div>
          <strong>{{ data.offerTitle }}</strong>
          <span>{{ data.offerAddress }}</span>
        </div>
      </div>

      <p class="message">{{ data.message }}</p>
    </mat-dialog-content>

    <mat-dialog-actions>
      <button mat-flat-button class="btn btn-play btn-block" (click)="close()">Got it</button>
    </mat-dialog-actions>
  `,
  styleUrls: ['./winner-dialog.component.scss']
})
export class WinnerDialogComponent {

  constructor(
    @Inject(MAT_DIALOG_DATA) readonly data: ApiNotification,
    private readonly _dialogRef: MatDialogRef<WinnerDialogComponent>
  ) {}

  close() {
    this._dialogRef.close();
  }

}
