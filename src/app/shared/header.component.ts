import { ChangeDetectionStrategy, Component, HostListener, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PORTAL_LOGIN_URL } from '../config';
import { IconComponent } from './icon.component';

@Component({
  selector: 'dio-header',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="fixed inset-x-0 top-0 z-50 transition-all duration-300"
      [class]="scrolled() || open() ? 'border-b border-white/10 bg-ink-950/80 backdrop-blur-xl' : 'border-b border-transparent'">
      <div class="container-x flex h-[4.5rem] items-center justify-between gap-6">
        <a routerLink="/" class="flex items-center gap-3" aria-label="DIO, ir al inicio">
          <img src="/assets/logo-dio.svg" alt="DIO" width="84" height="30" class="h-7 w-auto">
          <span class="hidden rounded-md border border-white/15 px-1.5 py-0.5 text-[10px] font-bold tracking-widest text-slate-300 sm:inline">EAS</span>
        </a>

        <nav class="hidden items-center gap-1 lg:flex" aria-label="Secciones">
          @for (l of links; track l.id) {
            <a routerLink="/" [fragment]="l.id" class="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white">{{ l.label }}</a>
          }
        </nav>

        <div class="hidden items-center gap-2 sm:flex">
          <a [href]="loginUrl" class="btn-ghost-dark !py-2.5">
            <dio-icon name="login" class="size-4" /> Ingresar
          </a>
          <a routerLink="/" fragment="suscripcion" class="btn-accent !py-2.5">Armar suscripción</a>
        </div>

        <button type="button" class="grid size-10 place-items-center rounded-xl border border-white/15 text-white lg:hidden sm:ml-0"
          [attr.aria-expanded]="open()" aria-controls="menu-movil" (click)="open.set(!open())">
          <span class="sr-only">{{ open() ? 'Cerrar menú' : 'Abrir menú' }}</span>
          <dio-icon [name]="open() ? 'close' : 'menu'" class="size-5" />
        </button>
      </div>

      @if (open()) {
        <div id="menu-movil" class="container-x grid gap-1 pb-6 lg:hidden">
          @for (l of links; track l.id) {
            <a routerLink="/" [fragment]="l.id" (click)="open.set(false)" class="rounded-xl px-3 py-3 text-base font-medium text-slate-200 hover:bg-white/5">{{ l.label }}</a>
          }
          <div class="mt-3 grid grid-cols-2 gap-2">
            <a [href]="loginUrl" class="btn-ghost-dark"><dio-icon name="login" class="size-4" /> Ingresar</a>
            <a routerLink="/" fragment="suscripcion" (click)="open.set(false)" class="btn-accent">Armar suscripción</a>
          </div>
        </div>
      }
    </header>
  `,
})
export class HeaderComponent {
  readonly loginUrl = PORTAL_LOGIN_URL;
  readonly open = signal(false);
  readonly scrolled = signal(false);
  readonly links = [
    { id: 'soluciones', label: 'Soluciones' },
    { id: 'plataforma', label: 'Plataforma' },
    { id: 'sinergias', label: 'Sinergias' },
    { id: 'estandares', label: 'Estándares' },
    { id: 'preguntas', label: 'Preguntas' },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 12);
  }
}
