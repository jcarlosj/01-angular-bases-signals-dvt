import { Routes } from '@angular/router';

import { CounterPage } from './pages/counter/counter';
import { Hero } from './pages/hero/hero';
import { Dragonball } from './pages/dragonball/dragonball';

export const routes: Routes = [
  { path: '', component: CounterPage },
  { path: 'hero', component: Hero },
  { path: 'dragonball', component: Dragonball },
  { path: 'dragonball-super', loadComponent: () => import('./pages/dragonball-super/dragonball-super').then( c => c.DragonballSuper ) },
  { path: '**', redirectTo: '' }
];
