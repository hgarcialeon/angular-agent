import { ActionType, Character, CharacterGender, CharacterStatus, CharacterTableRow } from './character.types';

export function toCharacterTableRow(character: Character): CharacterTableRow {
  const actionType = mapGenderToActionType(character.gender);

  return {
    id: character.id,
    name: character.name,
    statusLabel: character.status,
    statusIcon: mapStatusToIcon(character.status),
    species: character.species,
    gender: character.gender,
    originName: character.origin.name,
    actionType,
    actionPath: mapActionPath(character.id, actionType)
  };
}

export function mapGenderToActionType(gender: CharacterGender): ActionType | null {
  switch (gender) {
    case 'Male':
      return 'food';
    case 'Female':
      return 'spa';
    default:
      return null;
  }
}

export function mapStatusToIcon(status: CharacterStatus): string {
  switch (status) {
    case 'Alive':
      return '🟢';
    case 'Dead':
      return '☠️';
    default:
      return '❓';
  }
}

export function mapGenderToActionLabel(gender: CharacterGender): string | null {
  switch (gender) {
    case 'Male':
      return 'Pedir comida';
    case 'Female':
      return 'Vamos al spa';
    default:
      return null;
  }
}

export function mapActionPath(characterId: string, actionType: ActionType | null): string | null {
  switch (actionType) {
    case 'food':
      return `/actions/food/${characterId}`;
    case 'spa':
      return `/actions/spa/${characterId}`;
    default:
      return null;
  }
}
