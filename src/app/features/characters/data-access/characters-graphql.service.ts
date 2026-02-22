import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { Character, CharacterPage, GraphQlResponse } from '../domain';

interface CharacterDetailResponse {
  data?: {
    character: Character | null;
  };
  errors?: Array<{ message: string }>;
}

@Injectable({ providedIn: 'root' })
export class CharactersGraphqlService {
  private readonly httpClient = inject(HttpClient);
  private readonly graphqlUrl = 'https://rickandmortyapi.com/graphql';

  fetchCharactersPage(params: {
    page: number;
    searchTerm: string;
    status: string;
    gender: string;
  }): Observable<CharacterPage> {
    const { page, searchTerm, status, gender } = params;

    const filter = {
      ...(searchTerm.trim() ? { name: searchTerm.trim() } : {}),
      ...(status !== 'all' ? { status } : {}),
      ...(gender !== 'all' ? { gender } : {})
    };

    return this.httpClient
      .post<GraphQlResponse>(this.graphqlUrl, {
        query: `
          query Characters($page: Int, $filter: FilterCharacter) {
            characters(page: $page, filter: $filter) {
              info {
                count
                pages
                next
                prev
              }
              results {
                id
                name
                status
                species
                gender
                origin {
                  name
                }
              }
            }
          }
        `,
        variables: {
          page,
          filter
        }
      })
      .pipe(
        map((response) => {
          if (response.errors?.length) {
            return {
              characters: [],
              page,
              totalPages: 1,
              totalCount: 0,
              hasNextPage: false,
              hasPrevPage: false,
              error: response.errors[0].message
            } satisfies CharacterPage;
          }

          const info = response.data?.characters?.info;
          const results = response.data?.characters?.results ?? [];

          return {
            characters: results,
            page,
            totalPages: info?.pages ?? 1,
            totalCount: info?.count ?? 0,
            hasNextPage: Boolean(info?.next),
            hasPrevPage: Boolean(info?.prev),
            error: null
          } satisfies CharacterPage;
        }),
        catchError(() =>
          of({
            characters: [],
            page,
            totalPages: 1,
            totalCount: 0,
            hasNextPage: false,
            hasPrevPage: false,
            error: 'i18n:errors.graphqlLoad'
          } satisfies CharacterPage)
        )
      );
  }

  fetchCharacterById(characterId: string): Observable<Character | null> {
    return this.httpClient
      .post<CharacterDetailResponse>(this.graphqlUrl, {
        query: `
          query CharacterById($id: ID!) {
            character(id: $id) {
              id
              name
              status
              species
              gender
              origin {
                name
              }
            }
          }
        `,
        variables: {
          id: characterId
        }
      })
      .pipe(
        map((response) => {
          if (response.errors?.length) {
            return null;
          }

          return response.data?.character ?? null;
        }),
        catchError(() => of(null))
      );
  }
}
