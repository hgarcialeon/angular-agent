import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-table-shell',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './table-shell.html',
  styleUrl: './table-shell.scss'
})
export class TableShell {
  readonly isLoading = input<boolean>(false);
  readonly isEmpty = input<boolean>(false);
  readonly emptyMessage = input<string>('No data found.');
  readonly emptyColspan = input<number>(1);
  readonly caption = input<string>('Data table');
}
