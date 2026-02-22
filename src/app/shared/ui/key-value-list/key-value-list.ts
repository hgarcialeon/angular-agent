import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export interface KeyValueListItem {
  label: string;
  value: string;
}

@Component({
  selector: 'app-key-value-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './key-value-list.html',
  styleUrl: './key-value-list.scss'
})
export class KeyValueList {
  readonly items = input<KeyValueListItem[]>([]);
}
