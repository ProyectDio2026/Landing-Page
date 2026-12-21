import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PORTAL_LOGIN_URL } from '../config';
import { MODULES } from './data';

@Component({
  selector: 'dio-footer',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="relative overflow-hidden bg-ink-950 text-slate-400">
      <div class="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand-700/20 blur-3xl"></div>
      <div class="container-x relative grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <img src="/assets/logo-dio.svg" alt="DIO" width="96" height="34" class="h-8 w-auto">
          <p class="mt-5 max-w-xs text-sm leading-relaxed">Plataformas empresariales modulares por suscripción, sobre un mismo núcleo de datos maestros.</p>
          <a [href]="loginUrl" class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-300 hover:text-accent-200">Ingresar al portal →</a>
        </div>
        <div>
          <p class="text-xs font-bold uppercase tracking-widest text-white">Soluciones</p>
          <ul class="mt-4 grid gap-2.5 text-sm">
            @for (m of modules; track m.key) {
              <li><a routerLink="/" fragment="soluciones" class="transition hover:text-white">{{ m.key }} · {{ m.area }}</a></li>
            }
          </ul>
        </div>
        <div>
          <p class="text-xs font-bold uppercase tracking-widest text-white">Plataforma</p>
          <ul class="mt-4 grid gap-2.5 text-sm">
            <li><a routerLink="/" fragment="plataforma" class="transition hover:text-white">Recorrido del producto</a></li>
            <li><a routerLink="/" fragment="sinergias" class="transition hover:text-white">Mapa de sinergias</a></li>
            <li><a routerLink="/" fragment="estandares" class="transition hover:text-white">Estándares y datos maestros</a></li>
            <li><a routerLink="/" fragment="suscripcion" class="transition hover:text-white">Modelo de suscripción</a></li>
          </ul>
        </div>
        <div>
          <p class="text-xs font-bold uppercase tracking-widest text-white">Empresa</p>
          <ul class="mt-4 grid gap-2.5 text-sm">
            <li><a routerLink="/" fragment="preguntas" class="transition hover:text-white">Preguntas frecuentes</a></li>
            <li><a routerLink="/" fragment="contacto" class="transition hover:text-white">Agendar demo</a></li>
            <li><a routerLink="/privacidad" class="transition hover:text-white">Privacidad</a></li>
          </ul>
        </div>
      </div>
      <div class="container-x relative flex flex-col items-center justify-between gap-2 border-t border-white/10 py-6 text-xs sm:flex-row">
        <span>© {{ year }} DIO. Todos los derechos reservados.</span>
        <a routerLink="/privacidad" class="hover:text-white">Datos tratados conforme a la Ley 1581 de 2012</a>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly modules = MODULES;
  readonly loginUrl = PORTAL_LOGIN_URL;
  readonly year = 2026;
}
