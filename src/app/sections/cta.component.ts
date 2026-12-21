import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PORTAL_LOGIN_URL } from '../config';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'dio-cta',
  imports: [RouterLink, IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="bg-slate-50 pb-24">
      <div class="container-x">
        <div dioReveal class="relative isolate overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-700 via-brand-600 to-accent-600 px-8 py-16 text-center text-white shadow-2xl shadow-brand-700/30 sm:px-16">
          <div class="pointer-events-none absolute inset-0 -z-10 opacity-30 grid-bg"></div>
          <div class="pointer-events-none absolute -left-20 -top-20 -z-10 size-80 rounded-full bg-fuchsia-400/40 blur-3xl"></div>
          <div class="pointer-events-none absolute -bottom-24 -right-10 -z-10 size-80 rounded-full bg-accent-300/40 blur-3xl"></div>
          <p class="text-xs font-bold uppercase tracking-[0.2em] text-white/70">Arquitectura consultiva B2B</p>
          <h2 class="mx-auto mt-4 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">Diseñemos juntos su hoja de ruta EAS</h2>
          <p class="mx-auto mt-5 max-w-2xl text-lg text-white/80">Ya sea un primer dominio o una suite completa, nuestro equipo le guía en una sesión personalizada.</p>
          <div class="mt-10 flex flex-wrap justify-center gap-3">
            <a routerLink="/" fragment="contacto" class="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-brand-700 shadow-xl transition hover:-translate-y-0.5">Agendar demo <dio-icon name="arrow" class="size-4" [stroke]="2.2" /></a>
            <a [href]="loginUrl" class="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 font-bold text-white backdrop-blur transition hover:bg-white/20"><dio-icon name="login" class="size-4" /> Ya soy cliente: ingresar</a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class CtaComponent {
  readonly loginUrl = PORTAL_LOGIN_URL;
}
