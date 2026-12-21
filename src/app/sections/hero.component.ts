import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PORTAL_LOGIN_URL } from '../config';
import { MODULES } from '../shared/data';
import { IconComponent } from '../shared/icon.component';

const WORDS = ['Finanzas', 'Talento', 'Activos', 'Campo', 'Clientes'];

@Component({
  selector: 'dio-hero',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="inicio" class="relative isolate overflow-hidden bg-ink-950 pb-20 pt-32 text-white sm:pb-28 sm:pt-40">
      <!-- Fondo: aurora de marca + cuadrícula -->
      <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div class="absolute -left-40 top-0 size-[38rem] animate-aurora rounded-full bg-brand-600/40 blur-[120px]"></div>
        <div class="absolute -right-32 top-40 size-[30rem] animate-aurora rounded-full bg-accent-500/25 blur-[120px] [animation-delay:-6s]"></div>
        <div class="absolute bottom-0 left-1/3 size-[26rem] animate-aurora rounded-full bg-fuchsia-600/20 blur-[120px] [animation-delay:-12s]"></div>
        <div class="grid-bg absolute inset-0"></div>
      </div>

      <div class="container-x grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p class="inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1 pl-1 pr-3 text-xs font-semibold text-slate-200 backdrop-blur">
            <span class="rounded-full bg-gradient-to-r from-brand-500 to-accent-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">EAS</span>
            Arquitectura empresarial modular por suscripción
          </p>

          <h1 class="mt-7 animate-fade-up text-4xl font-extrabold leading-[1.05] tracking-tight [animation-delay:80ms] sm:text-5xl lg:text-[4rem]">
            Sistemas EAS que escalan desde un módulo clave hasta una
            <span class="text-gradient">operación conectada.</span>
          </h1>

          <p class="mt-6 flex animate-fade-up flex-wrap items-center gap-x-2 text-xl font-semibold text-slate-300 [animation-delay:160ms]">
            Empiece hoy por
            <span class="relative inline-flex h-[1.4em] min-w-[7ch] overflow-hidden align-bottom" aria-live="polite">
              @for (w of words; track w; let i = $index) {
                <span class="absolute inset-0 transition-all duration-500"
                  [class]="i === word() ? 'translate-y-0 opacity-100 text-accent-300' : (i < word() ? '-translate-y-full opacity-0' : 'translate-y-full opacity-0')"
                  [attr.aria-hidden]="i !== word()">{{ w }}</span>
              }
            </span>
          </p>

          <p class="mt-5 max-w-xl animate-fade-up text-lg leading-relaxed text-slate-400 [animation-delay:220ms]">
            Adopte ERP, HCM, EAM, FSM o CRM de forma individual, o actívelos en conjunto bajo una misma suscripción para eliminar silos y multiplicar la trazabilidad.
          </p>

          <div class="mt-9 flex animate-fade-up flex-wrap gap-3 [animation-delay:300ms]">
            <a routerLink="/" fragment="suscripcion" class="btn-accent !px-6 !py-3.5 !text-base">
              Armar mi suscripción <dio-icon name="arrow" class="size-4" [stroke]="2.2" />
            </a>
            <a [href]="loginUrl" class="btn-ghost-dark !px-6 !py-3.5 !text-base">
              <dio-icon name="login" class="size-4" /> Ingresar al portal
            </a>
          </div>

          <ul class="mt-10 grid animate-fade-up gap-3 text-sm text-slate-300 [animation-delay:380ms] sm:grid-cols-3">
            @for (c of checks; track c) {
              <li class="flex items-center gap-2">
                <span class="grid size-5 place-items-center rounded-full bg-accent-400/15 text-accent-300"><dio-icon name="check" class="size-3" [stroke]="3" /></span>
                {{ c }}
              </li>
            }
          </ul>
        </div>

        <!-- Órbita de módulos alrededor del núcleo de datos maestros -->
        <div class="relative mx-auto aspect-square w-full max-w-[34rem] animate-fade-up [animation-delay:200ms]" aria-label="Módulos conectados al núcleo de datos maestros" role="img">
          <div class="absolute inset-[6%] rounded-full border border-dashed border-white/10 motion-safe:animate-[spin_80s_linear_infinite]"></div>
          <div class="absolute inset-[20%] rounded-full border border-white/5"></div>

          <svg class="absolute inset-0 size-full" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#9f74f8" /><stop offset="1" stop-color="#1fcfe5" />
              </linearGradient>
            </defs>
            @for (n of nodes; track n.key; let i = $index) {
              <line x1="50" y1="50" [attr.x2]="n.x" [attr.y2]="n.y" stroke="url(#hero-line)"
                [attr.stroke-width]="i === active() ? 0.6 : 0.3" stroke-dasharray="1.6 1.6"
                [attr.opacity]="i === active() ? 1 : 0.45" class="motion-safe:animate-dash transition-all" />
            }
          </svg>

          <!-- Núcleo -->
          <div class="absolute left-1/2 top-1/2 grid size-[34%] -translate-x-1/2 -translate-y-1/2 place-items-center">
            <span class="absolute inset-0 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 motion-safe:animate-ping2"></span>
            <div class="relative grid size-full place-items-center rounded-full bg-gradient-to-br from-brand-500 via-brand-600 to-accent-600 p-[2px] shadow-2xl shadow-brand-600/50">
              <div class="grid size-full place-items-center rounded-full bg-ink-900 text-center">
                <div>
                  <dio-icon name="database" class="mx-auto size-6 text-accent-300" />
                  <p class="mt-1.5 text-[9px] font-extrabold uppercase tracking-widest sm:text-[11px]">Núcleo maestro</p>
                  <p class="hidden text-[10px] text-slate-400 sm:block">MDM · API · Estándares</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Nodos -->
          @for (n of nodes; track n.key; let i = $index) {
            <button type="button" class="absolute -translate-x-1/2 -translate-y-1/2 text-left focus:outline-none"
              [style.left.%]="n.x" [style.top.%]="n.y" (mouseenter)="pick(i)" (focus)="pick(i)" [attr.aria-label]="n.key + ': ' + n.area">
              <span class="flex items-center gap-2 rounded-2xl border bg-ink-900/90 p-1.5 pr-3 backdrop-blur transition duration-300 sm:gap-2.5 sm:p-2 sm:pr-3.5"
                [class]="i === active() ? 'scale-110 border-white/30 shadow-xl ' + n.tone.glow : 'border-white/10'">
                <span class="grid size-8 place-items-center rounded-xl bg-gradient-to-br text-white sm:size-9" [class]="n.tone.icon">
                  <dio-icon [name]="n.icon" class="size-[18px]" />
                </span>
                <span>
                  <span class="block text-sm font-extrabold leading-none">{{ n.key }}</span>
                  <span class="mt-1 hidden whitespace-nowrap text-[10px] text-slate-400 sm:block">{{ n.area }}</span>
                </span>
              </span>
            </button>
          }

          <!-- Lo que aporta el nodo activo -->
          <p class="absolute -bottom-6 left-1/2 w-[92%] -translate-x-1/2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center text-xs text-slate-300 backdrop-blur sm:-bottom-2">
            <strong class="text-white">{{ current().key }}</strong> · {{ current().connects }}
          </p>
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent {
  readonly loginUrl = PORTAL_LOGIN_URL;
  readonly words = WORDS;
  readonly checks = ['Despliegue gradual por dominio', 'Núcleo de datos único', 'Evolución continua incluida'];
  readonly nodes = MODULES.map((m, i) => {
    const angle = (-90 + i * 72) * (Math.PI / 180);
    return { ...m, x: +(50 + 40 * Math.cos(angle)).toFixed(2), y: +(50 + 40 * Math.sin(angle)).toFixed(2) };
  });
  readonly word = signal(0);
  readonly active = signal(1);
  readonly current = computed(() => this.nodes[this.active()]);
  private paused = false;

  constructor() {
    const destroyRef = inject(DestroyRef);
    // Los temporizadores solo corren en el navegador (el prerender no los espera).
    afterNextRender(() => {
      const t1 = setInterval(() => this.word.update((w) => (w + 1) % WORDS.length), 2200);
      const t2 = setInterval(() => !this.paused && this.active.update((a) => (a + 1) % this.nodes.length), 3000);
      destroyRef.onDestroy(() => { clearInterval(t1); clearInterval(t2); });
    });
  }

  pick(i: number): void {
    this.active.set(i);
    this.paused = true;
    setTimeout(() => (this.paused = false), 6000);
  }
}
