import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, finalize, map, of, switchMap } from 'rxjs';
import { CharactersGraphqlService } from '../data-access';
import { Character } from '../domain';
import { DataCard, KeyValueList, KeyValueListItem, PageHeader } from '../../../shared/ui';
import { I18nService } from '../../../core/i18n/i18n.service';

type ActionType = 'food' | 'spa';

interface CharacterActionViewModel {
  action: ActionType | null;
  character: Character | null;
  error: string | null;
}

@Component({
  selector: 'app-character-action-page',
  imports: [RouterLink, PageHeader, DataCard, KeyValueList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './character-action-page.html',
  styleUrl: './character-action-page.scss'
})
export class CharacterActionPage {
  private readonly route = inject(ActivatedRoute);
  private readonly charactersGraphqlService = inject(CharactersGraphqlService);
  protected readonly i18n = inject(I18nService);

  protected readonly isLoading = signal(false);

  private readonly initialViewModel: CharacterActionViewModel = {
    action: null,
    character: null,
    error: null
  };

  private readonly vm = toSignal(
    this.route.paramMap.pipe(
      switchMap((params) => {
        const action = params.get('action');
        const characterId = params.get('characterId');

        if (!this.isActionType(action) || !characterId) {
          return of({
            action: null,
            character: null,
            error: 'i18n:errors.invalidActionRoute'
          } satisfies CharacterActionViewModel);
        }

        this.isLoading.set(true);

        return this.charactersGraphqlService.fetchCharacterById(characterId).pipe(
          map(
            (character) =>
              ({
                action,
                character,
                error: character ? null : 'i18n:errors.characterNotFound'
              }) satisfies CharacterActionViewModel
          ),
          catchError(() =>
            of({
              action,
              character: null,
              error: 'i18n:errors.characterLoad'
            } satisfies CharacterActionViewModel)
          ),
          finalize(() => this.isLoading.set(false))
        );
      })
    )
  );

  private readonly vmData = computed<CharacterActionViewModel>(
    () => this.vm() ?? this.initialViewModel
  );

  protected readonly actionTitle = computed(() => {
    const action = this.vmData().action;

    if (action === 'food') {
      return this.i18n.t('action.food.title');
    }

    if (action === 'spa') {
      return this.i18n.t('action.spa.title');
    }

    return this.i18n.t('action.default.title');
  });

  protected readonly actionDescription = computed(() => {
    const action = this.vmData().action;

    if (action === 'food') {
      return this.i18n.t('action.food.description');
    }

    if (action === 'spa') {
      return this.i18n.t('action.spa.description');
    }

    return this.i18n.t('action.default.description');
  });

  protected readonly selectedCharacter = computed(() => this.vmData().character);
  protected readonly errorMessage = computed(() => this.i18n.resolveI18nMessage(this.vmData().error));
  protected readonly detailItems = computed<KeyValueListItem[]>(() => {
    const character = this.selectedCharacter();

    if (!character) {
      return [];
    }

    return [
      { label: this.i18n.t('details.status'), value: character.status },
      { label: this.i18n.t('details.species'), value: character.species },
      { label: this.i18n.t('details.gender'), value: character.gender },
      { label: this.i18n.t('details.origin'), value: character.origin.name }
    ];
  });

  private isActionType(value: string | null): value is ActionType {
    return value === 'food' || value === 'spa';
  }
}
