export type CharacterStatus = 'Alive' | 'Dead' | 'unknown';
export type CharacterGender = 'Female' | 'Male' | 'Genderless' | 'unknown';
export type ActionType = 'food' | 'spa';

export interface Character {
  id: string;
  name: string;
  status: CharacterStatus;
  species: string;
  gender: CharacterGender;
  origin: {
    name: string;
  };
}

export interface CharacterInfo {
  count: number;
  pages: number;
  next: number | null;
  prev: number | null;
}

export interface CharacterPage {
  characters: Character[];
  page: number;
  totalPages: number;
  totalCount: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  error: string | null;
}

export interface CharacterTableRow {
  id: string;
  name: string;
  statusLabel: CharacterStatus;
  statusIcon: string;
  species: string;
  gender: CharacterGender;
  originName: string;
  actionType: ActionType | null;
  actionPath: string | null;
}

export interface GraphQlResponse {
  data?: {
    characters: {
      info: CharacterInfo;
      results: Character[];
    } | null;
  };
  errors?: Array<{ message: string }>;
}
