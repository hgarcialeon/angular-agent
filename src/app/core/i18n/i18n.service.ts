import { Injectable, signal } from '@angular/core';

export type Language = 'es' | 'en';

type Dictionary = Record<string, string>;

const TRANSLATIONS: Record<Language, Dictionary> = {
  es: {
    'shell.title': 'Dashboard',
    'shell.nav.characters': 'Personajes',
    'shell.nav.orders': 'Órdenes',
    'shell.nav.analytics': 'Analítica',
    'shell.language.label': 'Idioma',

    'filters.search': 'Buscar',
    'filters.searchPlaceholder': 'Buscar por nombre del personaje',
    'filters.searchAria': 'Buscar personajes por nombre',
    'filters.status': 'Estado',
    'filters.statusAria': 'Filtrar por estado',
    'filters.gender': 'Género',
    'filters.genderAria': 'Filtrar por género',
    'filters.formAria': 'Búsqueda y filtros',
    'option.all': 'Todos',

    'characters.title': 'Directorio de personajes',
    'characters.subtitle': 'API GraphQL pública: Rick and Morty',
    'characters.loading': 'Cargando datos...',
    'characters.tableCaption': 'Tabla de personajes',
    'characters.empty': 'No se encontraron personajes.',
    'characters.column.name': 'Nombre',
    'characters.column.status': 'Estado',
    'characters.column.species': 'Especie',
    'characters.column.gender': 'Género',
    'characters.column.origin': 'Origen',
    'characters.column.action': 'Acción',
    'characters.pagination': 'Paginación',
    'characters.previous': 'Anterior',
    'characters.next': 'Siguiente',
    'characters.page': 'Página',
    'characters.of': 'de',
    'characters.noResults': 'Sin resultados',

    'action.food.title': 'Solicitud de comida',
    'action.food.description': 'Este personaje realizará un pedido de comida.',
    'action.spa.title': 'Reserva de spa',
    'action.spa.description': 'Este personaje irá al spa para relajarse.',
    'action.default.title': 'Acción',
    'action.default.description': 'Detalle de acción',
    'action.back': 'Volver a la tabla',
    'action.loading': 'Cargando información del personaje...',

    'action.label.food': 'Pedir comida',
    'action.label.spa': 'Vamos al spa',

    'details.status': 'Estado',
    'details.species': 'Especie',
    'details.gender': 'Género',
    'details.origin': 'Origen',

    'orders.title': 'Órdenes',
    'orders.subtitle': 'Página placeholder lista para tu siguiente tabla o dashboard de órdenes.',
    'analytics.title': 'Analítica',
    'analytics.subtitle': 'Página placeholder para futuros dashboards y métricas.',

    'errors.graphqlLoad': 'No se pudieron cargar datos desde la API GraphQL.',
    'errors.invalidActionRoute': 'La ruta de acción no es válida.',
    'errors.characterNotFound': 'No se encontró el personaje seleccionado.',
    'errors.characterLoad': 'No se pudo cargar la información del personaje.'
  },
  en: {
    'shell.title': 'Dashboard',
    'shell.nav.characters': 'Characters',
    'shell.nav.orders': 'Orders',
    'shell.nav.analytics': 'Analytics',
    'shell.language.label': 'Language',

    'filters.search': 'Search',
    'filters.searchPlaceholder': 'Search by character name',
    'filters.searchAria': 'Search characters by name',
    'filters.status': 'Status',
    'filters.statusAria': 'Filter by status',
    'filters.gender': 'Gender',
    'filters.genderAria': 'Filter by gender',
    'filters.formAria': 'Search and filters',
    'option.all': 'All',

    'characters.title': 'Character Directory',
    'characters.subtitle': 'Public GraphQL API: Rick and Morty',
    'characters.loading': 'Loading data...',
    'characters.tableCaption': 'Characters table',
    'characters.empty': 'No characters found.',
    'characters.column.name': 'Name',
    'characters.column.status': 'Status',
    'characters.column.species': 'Species',
    'characters.column.gender': 'Gender',
    'characters.column.origin': 'Origin',
    'characters.column.action': 'Action',
    'characters.pagination': 'Pagination',
    'characters.previous': 'Previous',
    'characters.next': 'Next',
    'characters.page': 'Page',
    'characters.of': 'of',
    'characters.noResults': 'No results',

    'action.food.title': 'Food request',
    'action.food.description': 'This character will place a food order.',
    'action.spa.title': 'Spa reservation',
    'action.spa.description': 'This character will go to the spa to relax.',
    'action.default.title': 'Action',
    'action.default.description': 'Action detail',
    'action.back': 'Back to table',
    'action.loading': 'Loading character details...',

    'action.label.food': 'Order food',
    'action.label.spa': 'Go to spa',

    'details.status': 'Status',
    'details.species': 'Species',
    'details.gender': 'Gender',
    'details.origin': 'Origin',

    'orders.title': 'Orders',
    'orders.subtitle': 'Placeholder page ready for your next orders table or dashboard.',
    'analytics.title': 'Analytics',
    'analytics.subtitle': 'Placeholder page for future dashboards and metrics.',

    'errors.graphqlLoad': 'Failed to load data from the GraphQL API.',
    'errors.invalidActionRoute': 'The action route is invalid.',
    'errors.characterNotFound': 'The selected character was not found.',
    'errors.characterLoad': 'Failed to load character details.'
  }
};

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly language = signal<Language>(this.readInitialLanguage());

  setLanguage(language: Language): void {
    this.language.set(language);

    if (typeof window !== 'undefined') {
      window.localStorage.setItem('app.language', language);
    }
  }

  t(key: string): string {
    const lang = this.language();
    return TRANSLATIONS[lang][key] ?? TRANSLATIONS.en[key] ?? key;
  }

  resolveI18nMessage(message: string | null): string | null {
    if (!message) {
      return null;
    }

    if (message.startsWith('i18n:')) {
      return this.t(message.replace('i18n:', ''));
    }

    return message;
  }

  private readInitialLanguage(): Language {
    if (typeof window === 'undefined') {
      return 'es';
    }

    const stored = window.localStorage.getItem('app.language');
    return stored === 'en' || stored === 'es' ? stored : 'es';
  }
}
