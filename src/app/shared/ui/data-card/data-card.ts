import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-data-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './data-card.html',
  styleUrl: './data-card.scss'
})
export class DataCard {}
