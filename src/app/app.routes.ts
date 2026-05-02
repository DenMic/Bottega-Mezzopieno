import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadComponent: () =>
			import('./feature/home-page.component').then((module) => module.HomePageComponent),
	},
	{
		path: 'guida-sfuso',
		redirectTo: '',
		pathMatch: 'full',
	},
	{
		path: 'contatti',
		loadComponent: () =>
			import('./feature/contact-page.component').then((module) => module.ContactPageComponent),
	},
];
