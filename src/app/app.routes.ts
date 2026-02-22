import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadComponent: () =>
			import('./layouts/main-shell/main-shell').then((module) => module.MainShell),
		children: [
			{
				path: '',
				pathMatch: 'full',
				redirectTo: 'characters'
			},
			{
				path: 'characters',
				loadComponent: () =>
					import('./features/characters/pages').then((module) => module.CharactersPage)
			},
			{
				path: 'actions/:action/:characterId',
				loadComponent: () =>
					import('./features/characters/pages').then((module) => module.CharacterActionPage)
			},
			{
				path: 'orders',
				loadComponent: () =>
					import('./features/orders/pages/orders-page').then((module) => module.OrdersPage)
			},
			{
				path: 'analytics',
				loadComponent: () =>
					import('./features/analytics/pages/analytics-page').then(
						(module) => module.AnalyticsPage
					)
			}
		]
	}
];
