import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { combineLatest, finalize, switchMap, tap } from 'rxjs';
import { CharactersGraphqlService } from '../data-access';
import { ActionType, CharacterPage, CharacterTableRow, toCharacterTableRow } from '../domain';
import { FiltersBar, FiltersBarOption, TableShell } from '../../../shared/ui';
import { I18nService } from '../../../core/i18n/i18n.service';

@Component({
  selector: 'app-characters-page',
  imports: [FiltersBar, TableShell],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './characters-page.html',
  styleUrl: './characters-page.scss'
})
export class CharactersPage {
  private readonly charactersGraphqlService = inject(CharactersGraphqlService);
  private readonly router = inject(Router);
  protected readonly i18n = inject(I18nService);
  private readonly pageSize = 20;

  protected readonly searchTerm = signal('');
  protected readonly selectedStatus = signal('all');
  protected readonly selectedGender = signal('all');
  protected readonly currentPage = signal(1);
  protected readonly isLoading = signal(false);

  protected readonly statusOptions = ['all', 'Alive', 'Dead', 'unknown'] as const;
  protected readonly genderOptions = ['all', 'Female', 'Male', 'Genderless', 'unknown'] as const;

  protected readonly localizedStatusOptions = computed<FiltersBarOption[]>(() => {
    this.i18n.language();

    return this.statusOptions.map((value) => ({
      value,
      label: this.optionLabel(value)
    }));
  });

  protected readonly localizedGenderOptions = computed<FiltersBarOption[]>(() => {
    this.i18n.language();

    return this.genderOptions.map((value) => ({
      value,
      label: this.optionLabel(value)
    }));
  });

  private readonly pageData = toSignal(
    combineLatest([
      toObservable(this.searchTerm),
      toObservable(this.selectedStatus),
      toObservable(this.selectedGender),
      toObservable(this.currentPage)
    ]).pipe(
      switchMap(([searchTerm, status, gender, page]) => {
        this.isLoading.set(true);

        return this.charactersGraphqlService
          .fetchCharactersPage({
            page,
            searchTerm,
            status,
            gender
          })
          .pipe(finalize(() => this.isLoading.set(false)));
      }),
      tap((pageData) => {
        if (pageData.page > pageData.totalPages) {
          this.currentPage.set(pageData.totalPages);
        }
      })
    ),
    {
      initialValue: {
        characters: [],
        page: 1,
        totalPages: 1,
        totalCount: 0,
        hasNextPage: false,
        hasPrevPage: false,
        error: null
      } satisfies CharacterPage
    }
  );

  protected readonly tableRows = computed<CharacterTableRow[]>(() =>
    this.pageData().characters.map((character) => toCharacterTableRow(character))
  );
  protected readonly totalCount = computed(() => this.pageData().totalCount);
  protected readonly totalPages = computed(() => this.pageData().totalPages);
  protected readonly hasNextPage = computed(() => this.pageData().hasNextPage);
  protected readonly hasPrevPage = computed(() => this.pageData().hasPrevPage);
  protected readonly errorMessage = computed(() => this.i18n.resolveI18nMessage(this.pageData().error));

  protected onSearchChange(searchTerm: string): void {
    this.searchTerm.set(searchTerm);
    this.currentPage.set(1);
  }

  protected onStatusChange(status: string): void {
    this.selectedStatus.set(status);
    this.currentPage.set(1);
  }

  protected onGenderChange(gender: string): void {
    this.selectedGender.set(gender);
    this.currentPage.set(1);
  }

  protected goToPreviousPage(): void {
    if (!this.hasPrevPage()) {
      return;
    }

    this.currentPage.update((page) => page - 1);
  }

  protected goToNextPage(): void {
    if (!this.hasNextPage()) {
      return;
    }

    this.currentPage.update((page) => page + 1);
  }

  protected rowRangeText(): string {
    const total = this.totalCount();
    if (total === 0) {
      return this.i18n.t('characters.noResults');
    }

    const start = (this.currentPage() - 1) * this.pageSize + 1;
    const end = Math.min(this.currentPage() * this.pageSize, total);
    return `${start}-${end} ${this.i18n.t('characters.of')} ${total}`;
  }

  protected goToActionPage(actionPath: string | null): void {
    if (!actionPath) {
      return;
    }

    void this.router.navigateByUrl(actionPath);
  }

  protected actionLabel(actionType: ActionType | null): string {
    if (actionType === 'food') {
      return this.i18n.t('action.label.food');
    }

    if (actionType === 'spa') {
      return this.i18n.t('action.label.spa');
    }

    return '';
  }

  private optionLabel(optionValue: string): string {
    switch (optionValue) {
      case 'all':
        return this.i18n.t('option.all');
      case 'Alive':
      case 'Dead':
      case 'unknown':
      case 'Female':
      case 'Male':
      case 'Genderless':
        return optionValue;
      default:
        return optionValue;
    }
  }
}
