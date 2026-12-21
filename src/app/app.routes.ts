import { Routes } from '@angular/router';
import { HomePage } from './pages/home.page';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'DIO · Arquitectura empresarial modular por suscripción' },
  { path: 'privacidad', loadComponent: () => import('./pages/privacy.page').then((m) => m.PrivacyPage), title: 'Privacidad · DIO' },
  { path: 'gracias', loadComponent: () => import('./pages/thanks.page').then((m) => m.ThanksPage), title: 'Solicitud recibida · DIO' },
  { path: '404', loadComponent: () => import('./pages/not-found.page').then((m) => m.NotFoundPage), title: 'Página no encontrada · DIO' },
  { path: '**', loadComponent: () => import('./pages/not-found.page').then((m) => m.NotFoundPage), title: 'Página no encontrada · DIO' },
];
