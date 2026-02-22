import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

export interface FiltersBarOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-filters-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './filters-bar.html',
  styleUrl: './filters-bar.scss'
})
export class FiltersBar {
  readonly formAriaLabel = input<string>('Search and filters');
  readonly searchTerm = input<string>('');
  readonly selectedStatus = input<string>('all');
  readonly selectedGender = input<string>('all');
  readonly statusOptions = input<readonly FiltersBarOption[]>([]);
  readonly genderOptions = input<readonly FiltersBarOption[]>([]);
  readonly searchLabel = input<string>('Search');
  readonly searchPlaceholder = input<string>('Search');
  readonly searchAriaLabel = input<string>('Search');
  readonly statusLabel = input<string>('Status');
  readonly statusAriaLabel = input<string>('Status');
  readonly genderLabel = input<string>('Gender');
  readonly genderAriaLabel = input<string>('Gender');

  readonly searchTermChange = output<string>();
  readonly statusChange = output<string>();
  readonly genderChange = output<string>();

  protected onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.searchTermChange.emit(target?.value ?? '');
  }

  protected onStatusSelect(event: Event): void {
    const target = event.target as HTMLSelectElement | null;
    this.statusChange.emit(target?.value ?? 'all');
  }

  protected onGenderSelect(event: Event): void {
    const target = event.target as HTMLSelectElement | null;
    this.genderChange.emit(target?.value ?? 'all');
  }
}
