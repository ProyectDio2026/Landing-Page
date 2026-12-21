import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';
import { IconName } from '../shared/data';

interface Slide { id: string; tab: string; icon: IconName; title: string; text: string; points: string[] }

const AUTOPLAY_MS = 6500;

/** Carrusel con vistas de la plataforma (datos de ejemplo). */
@Component({
  selector: 'dio-showcase',
  imports: [IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="plataforma" class="relative overflow-hidden bg-white py-24 lg:py-32">
      <div class="pointer-events-none absolute left-1/2 top-24 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-100 via-fuchsia-50 to-accent-100 opacity-70 blur-3xl"></div>

      <div class="container-x relative">
        <div dioReveal class="mx-auto max-w-3xl text-center">
          <p class="eyebrow justify-center"><span class="h-px w-6 bg-brand-500"></span> La plataforma por dentro <span class="h-px w-6 bg-brand-500"></span></p>
          <h2 class="h-section">Un mismo diseño, <span class="text-gradient-dark">todos sus procesos</span></h2>
          <p class="lead">Entre por el portal y pase de un módulo a otro sin volver a iniciar sesión.</p>
        </div>

        <!-- Pestañas -->
        <div dioReveal="80" class="mx-auto mt-10 flex max-w-3xl snap-x gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white/80 p-1.5 shadow-sm backdrop-blur" role="tablist" aria-label="Vistas de la plataforma">
          @for (s of slides; track s.id; let i = $index) {
            <button type="button" role="tab" [id]="'tab-' + s.id" [attr.aria-selected]="i === index()" [attr.aria-controls]="'slide-' + s.id" (click)="go(i)"
              class="relative flex flex-1 snap-start items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition"
              [class]="i === index() ? 'bg-ink-950 text-white shadow-lg' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'">
              <dio-icon [name]="s.icon" class="size-4" /> {{ s.tab }}
              @if (i === index() && playing()) {
                @for (k of [tick()]; track k) {
                  <span class="absolute inset-x-3 bottom-1 h-0.5 origin-left rounded-full bg-accent-400" [style.animation]="'progress ' + autoplayMs + 'ms linear both'"></span>
                }
              }
            </button>
          }
        </div>

        <!-- Diapositivas -->
        <div dioReveal="140" class="relative mt-8" (mouseenter)="hold(true)" (mouseleave)="hold(false)" (focusin)="hold(true)" (focusout)="hold(false)"
          (pointerdown)="onDown($event)" (pointerup)="onUp($event)">
          <div class="overflow-hidden rounded-[2rem]">
            <div class="flex transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)]" [style.transform]="'translateX(-' + index() * 100 + '%)'">
              @for (s of slides; track s.id; let i = $index) {
                <div class="w-full shrink-0 px-0.5" role="tabpanel" [id]="'slide-' + s.id" [attr.aria-labelledby]="'tab-' + s.id" [attr.aria-hidden]="i !== index()" [attr.inert]="i !== index() ? '' : null">
                  <div class="grid items-center gap-10 rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-xl shadow-slate-900/5 sm:p-10 lg:grid-cols-[0.8fr_1.2fr]">
                    <div>
                      <span class="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-accent-500 text-white shadow-lg shadow-brand-600/30"><dio-icon [name]="s.icon" class="size-6" /></span>
                      <h3 class="mt-6 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">{{ s.title }}</h3>
                      <p class="mt-3 text-slate-600">{{ s.text }}</p>
                      <ul class="mt-6 grid gap-3">
                        @for (p of s.points; track p) {
                          <li class="flex gap-3 text-sm text-slate-700">
                            <span class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-100 text-accent-700"><dio-icon name="check" class="size-3" [stroke]="3" /></span>{{ p }}
                          </li>
                        }
                      </ul>
                    </div>

                    <!-- Ventana simulada -->
                    <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-brand-900/10">
                      <div class="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-2.5">
                        <span class="size-2.5 rounded-full bg-rose-300"></span><span class="size-2.5 rounded-full bg-amber-300"></span><span class="size-2.5 rounded-full bg-emerald-300"></span>
                        <span class="ml-3 truncate rounded-md bg-white px-3 py-1 text-[11px] text-slate-400 ring-1 ring-slate-200">portal.dio / {{ s.id }}</span>
                        <span class="ml-auto hidden text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:inline">Datos de ejemplo</span>
                      </div>
                      <div class="min-h-[20rem] bg-[#f6f5fb] p-5">
                        @switch (s.id) {
                          @case ('portal') {
                            <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-600">Hoy</p>
                            <p class="text-lg font-bold text-slate-950">Buenos días, Laura</p>
                            <div class="mt-4 grid grid-cols-3 gap-3">
                              @for (c of portalCards; track c.key) {
                                <div class="rounded-xl border border-slate-200 bg-white p-3.5">
                                  <span class="grid size-8 place-items-center rounded-lg bg-gradient-to-br text-white" [class]="c.tone"><dio-icon [name]="c.icon" class="size-4" /></span>
                                  <p class="mt-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">{{ c.key }}</p>
                                  <p class="text-sm font-bold text-slate-900">{{ c.name }}</p>
                                  <p class="mt-2 text-xs font-semibold text-brand-600">Entrar →</p>
                                </div>
                              }
                            </div>
                            <div class="mt-3 flex items-center gap-3 rounded-xl border border-accent-200 bg-accent-50 px-4 py-3 text-xs text-accent-800">
                              <dio-icon name="key" class="size-4" /> Sesión única: entra a HCM y CRM sin volver a escribir la contraseña.
                            </div>
                          }
                          @case ('nomina') {
                            <div class="flex flex-wrap items-center justify-between gap-2">
                              <div><p class="text-xs text-slate-500">Corrida regular · Diciembre 2026</p><p class="text-lg font-bold text-slate-950">Nómina quincenal</p></div>
                              <span class="rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-700">Aprobada</span>
                            </div>
                            <div class="mt-4 grid grid-cols-3 gap-3">
                              @for (k of payrollKpis; track k.label) {
                                <div class="rounded-xl border border-slate-200 bg-white p-3"><p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">{{ k.label }}</p><p class="mt-1 text-sm font-extrabold sm:text-base" [class]="k.cls">{{ k.value }}</p></div>
                              }
                            </div>
                            <table class="mt-3 w-full overflow-hidden rounded-xl bg-white text-left text-xs">
                              <thead class="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400"><tr><th class="px-3 py-2">Empleado</th><th class="px-3 py-2 text-right">Devengado</th><th class="px-3 py-2 text-right">Neto</th></tr></thead>
                              <tbody>
                                @for (r of payrollRows; track r.name) {
                                  <tr class="border-t border-slate-100"><td class="px-3 py-2 font-semibold text-slate-800">{{ r.name }}</td><td class="px-3 py-2 text-right text-slate-600">{{ r.gross }}</td><td class="px-3 py-2 text-right font-bold text-slate-900">{{ r.net }}</td></tr>
                                }
                              </tbody>
                            </table>
                            <p class="mt-3 flex items-center gap-2 text-xs text-slate-500"><dio-icon name="check" class="size-4 text-emerald-600" [stroke]="2.4" /> Asiento contable cuadrado y listo para el ERP.</p>
                          }
                          @case ('pipeline') {
                            <div class="flex items-center justify-between"><p class="text-lg font-bold text-slate-950">Pipeline comercial</p><span class="text-xs font-semibold text-slate-500">$ 412 M abiertos</span></div>
                            <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                              @for (col of pipeline; track col.stage) {
                                <div class="rounded-xl bg-slate-100/70 p-2">
                                  <p class="flex items-center justify-between px-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">{{ col.stage }} <span class="size-2 rounded-full" [class]="col.dot"></span></p>
                                  @for (d of col.deals; track d.name) {
                                    <div class="mt-2 rounded-lg border border-slate-200 bg-white p-2.5 shadow-sm"><p class="truncate text-xs font-bold text-slate-800">{{ d.name }}</p><p class="mt-1 text-[11px] text-slate-500">{{ d.amount }}</p></div>
                                  }
                                </div>
                              }
                            </div>
                          }
                          @case ('permisos') {
                            <div class="flex items-center justify-between"><p class="text-lg font-bold text-slate-950">Usuarios y accesos</p><span class="rounded-lg bg-brand-600 px-3 py-1.5 text-[11px] font-bold text-white">+ Nuevo usuario</span></div>
                            <div class="mt-4 grid gap-2">
                              @for (u of users; track u.name) {
                                <div class="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5">
                                  <span class="grid size-8 place-items-center rounded-full bg-brand-100 text-[11px] font-bold text-brand-700">{{ u.initials }}</span>
                                  <span class="min-w-0 flex-1"><span class="block truncate text-sm font-bold text-slate-800">{{ u.name }}</span><span class="block truncate text-[11px] text-slate-500">{{ u.role }}</span></span>
                                  <span class="flex gap-1">
                                    @for (m of u.mods; track m) { <span class="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">{{ m }}</span> }
                                  </span>
                                </div>
                              }
                            </div>
                            <p class="mt-3 text-xs text-slate-500">Con un módulo, la persona entra directo. Con varios, elige desde el inicio.</p>
                          }
                        }
                      </div>
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>

          <!-- Controles -->
          <div class="mt-6 flex items-center justify-center gap-4">
            <button type="button" (click)="prev()" class="grid size-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-brand-300 hover:text-brand-700" aria-label="Vista anterior"><dio-icon name="left" class="size-5" /></button>
            <div class="flex items-center gap-2">
              @for (s of slides; track s.id; let i = $index) {
                <button type="button" (click)="go(i)" class="h-2 rounded-full transition-all" [class]="i === index() ? 'w-8 bg-brand-600' : 'w-2 bg-slate-300 hover:bg-slate-400'" [attr.aria-label]="'Ir a ' + s.tab"></button>
              }
            </div>
            <button type="button" (click)="next()" class="grid size-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-brand-300 hover:text-brand-700" aria-label="Vista siguiente"><dio-icon name="right" class="size-5" /></button>
            <button type="button" (click)="toggle()" class="ml-2 rounded-full px-3 py-2 text-xs font-semibold text-slate-500 hover:text-slate-900">{{ playing() ? 'Pausar' : 'Reproducir' }}</button>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ShowcaseComponent {
  readonly autoplayMs = AUTOPLAY_MS;
  readonly slides: Slide[] = [
    { id: 'portal', tab: 'Portal', icon: 'key', title: 'Un solo acceso para todos sus módulos', text: 'El portal DIO autentica una vez y abre cada aplicativo con un token firmado de corta duración.', points: ['Inicio de sesión único (SSO) para HCM, CRM y lo que active después.', 'Cada persona ve solo los módulos que tiene asignados.', 'Vuelva al portal desde cualquier módulo con un clic.'] },
    { id: 'nomina', tab: 'Nómina HCM', icon: 'people', title: 'Nómina colombiana, calculada y contabilizada', text: 'Corridas regulares, de prima, de cesantías y de liquidación con los parámetros vigentes de 2026.', points: ['Horas extra, recargos y retención en la fuente por tramos.', 'El asiento contable solo sale si cuadra.', 'Desprendibles listos para cada colaborador.'] },
    { id: 'pipeline', tab: 'Pipeline CRM', icon: 'handshake', title: 'Ventas visibles de punta a punta', text: 'Cuentas, contactos y oportunidades por etapa, con cotizaciones calculadas en el servidor.', points: ['Etapas del pipeline configurables por empresa.', 'Actividades y pendientes de cada negocio.', 'Totales de cotización confiables, sin errores de fórmula.'] },
    { id: 'permisos', tab: 'Permisos', icon: 'shield', title: 'Usuarios y accesos en un solo lugar', text: 'Cree usuarios, asigne módulos y roles, y retire accesos al instante desde el portal.', points: ['Roles por módulo: administrador, ventas, nómina, solo lectura…', 'Quitar un módulo cierra el acceso en ese aplicativo.', 'Cada empresa administra solo a su gente.'] },
  ];
  readonly portalCards = [
    { key: 'HCM', name: 'Capital humano', icon: 'people' as IconName, tone: 'from-accent-600 to-accent-400' },
    { key: 'CRM', name: 'Clientes', icon: 'handshake' as IconName, tone: 'from-emerald-600 to-emerald-400' },
    { key: 'Permisos', name: 'Accesos', icon: 'shield' as IconName, tone: 'from-brand-600 to-brand-400' },
  ];
  readonly payrollKpis = [
    { label: 'Devengado', value: '$ 48,2 M', cls: 'text-slate-900' },
    { label: 'Deducciones', value: '$ 6,1 M', cls: 'text-rose-600' },
    { label: 'Neto', value: '$ 42,1 M', cls: 'text-brand-700' },
  ];
  readonly payrollRows = [
    { name: 'Ana Gómez', gross: '$ 4.850.000', net: '$ 4.268.000' },
    { name: 'Carlos Ruiz', gross: '$ 2.999.095', net: '$ 2.759.000' },
    { name: 'Sofía Herrera', gross: '$ 6.200.000', net: '$ 5.394.000' },
  ];
  readonly pipeline = [
    { stage: 'Nuevo', dot: 'bg-slate-400', deals: [{ name: 'Andina Energía', amount: '$ 38 M' }, { name: 'Grupo Rivera', amount: '$ 12 M' }] },
    { stage: 'Calificación', dot: 'bg-accent-500', deals: [{ name: 'Logística Norte', amount: '$ 95 M' }] },
    { stage: 'Propuesta', dot: 'bg-brand-500', deals: [{ name: 'Clínica del Valle', amount: '$ 140 M' }, { name: 'Agro Sur', amount: '$ 27 M' }] },
    { stage: 'Ganado', dot: 'bg-emerald-500', deals: [{ name: 'Metro Servicios', amount: '$ 100 M' }] },
  ];
  readonly users = [
    { initials: 'LP', name: 'Laura Pérez', role: 'Ventas', mods: ['CRM'] },
    { initials: 'CM', name: 'Carlos Mejía', role: 'Analista de nómina', mods: ['HCM'] },
    { initials: 'SR', name: 'Sofía Rojas', role: 'Gerencia', mods: ['HCM', 'CRM'] },
    { initials: 'AD', name: 'Administrador', role: 'Propietario', mods: ['HCM', 'CRM', 'Permisos'] },
  ];

  readonly index = signal(0);
  readonly playing = signal(true);
  /** Reinicia la barra de progreso de la pestaña activa. */
  readonly tick = signal(0);
  private held = false;
  private timer?: ReturnType<typeof setInterval>;
  private downX = 0;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) this.playing.set(false);
      this.restart();
      destroyRef.onDestroy(() => clearInterval(this.timer));
    });
  }

  go(i: number): void {
    this.index.set((i + this.slides.length) % this.slides.length);
    this.restart();
  }
  next(): void { this.go(this.index() + 1); }
  prev(): void { this.go(this.index() - 1); }

  toggle(): void {
    this.playing.update((p) => !p);
    this.restart();
  }

  hold(value: boolean): void {
    this.held = value;
    if (!value) this.restart();
  }

  onDown(e: PointerEvent): void { this.downX = e.clientX; }
  onUp(e: PointerEvent): void {
    const dx = e.clientX - this.downX;
    if (Math.abs(dx) > 50) (dx < 0 ? this.next() : this.prev());
  }

  private restart(): void {
    clearInterval(this.timer);
    this.tick.update((t) => t + 1);
    if (typeof window === 'undefined' || !this.playing()) return;
    this.timer = setInterval(() => {
      if (!this.held) { this.index.update((i) => (i + 1) % this.slides.length); this.tick.update((t) => t + 1); }
    }, AUTOPLAY_MS);
  }
}
