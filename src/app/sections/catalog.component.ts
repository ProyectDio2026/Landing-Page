import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ADDONS, MODULES } from '../shared/data';
import { IconComponent } from '../shared/icon.component';
import { PlanService } from '../shared/plan.service';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'dio-catalog',
  imports: [IconComponent, RevealDirective, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="soluciones" class="relative bg-slate-50 py-24 lg:py-32">
      <div class="container-x">
        <div class="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div dioReveal class="max-w-2xl">
            <p class="eyebrow"><span class="h-px w-6 bg-brand-500"></span> Portafolio modular EAS</p>
            <h2 class="h-section">Contrate un dominio puntual o active una <span class="text-gradient-dark">suite interconectada</span></h2>
            <p class="lead">Cada sistema aporta rigor operativo desde el primer día. Al combinarlos, los flujos entre áreas se unifican solos.</p>
          </div>

          <div dioReveal="100" class="inline-flex shrink-0 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm" role="tablist" aria-label="Modo de contratación">
            @for (m of modes; track m.id) {
              <button type="button" role="tab" [attr.aria-selected]="mode() === m.id" (click)="mode.set(m.id)"
                class="rounded-xl px-4 py-2.5 text-sm font-semibold transition"
                [class]="mode() === m.id ? 'bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-md shadow-brand-600/25' : 'text-slate-600 hover:text-slate-950'">
                {{ m.label }}
              </button>
            }
          </div>
        </div>

        <p dioReveal class="mt-8 flex items-start gap-3 rounded-2xl border border-brand-100 bg-white p-4 text-sm text-slate-600">
          <span class="grid size-8 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600"><dio-icon [name]="mode() === 'solo' ? 'bolt' : 'spark'" class="size-4" /></span>
          @if (mode() === 'solo') {
            <span><strong class="text-slate-900">Enfoque individual:</strong> resuelva el reto de un área con puesta en marcha rápida, preparado para integrarse después.</span>
          } @else {
            <span><strong class="text-slate-900">En conjunto:</strong> cada módulo publica y consume eventos del resto. Así se conecta cada uno con la suite.</span>
          }
        </p>

        <div class="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          @for (m of modules; track m.key; let i = $index) {
            <article [dioReveal]="i * 70" class="card group relative flex flex-col overflow-hidden p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5"
              [class]="m.tone.ring + (plan.has(m.key) ? ' !border-brand-400 ring-4 ring-brand-500/10' : '')">
              <div class="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-gradient-to-br opacity-0 blur-2xl transition duration-500 group-hover:opacity-20" [class]="m.tone.icon"></div>
              <div class="flex items-start justify-between gap-3">
                <span class="grid size-12 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg" [class]="m.tone.icon + ' ' + m.tone.glow">
                  <dio-icon [name]="m.icon" class="size-6" />
                </span>
                <button type="button" (click)="plan.toggle(m.key)" [attr.aria-pressed]="plan.has(m.key)"
                  class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition"
                  [class]="plan.has(m.key) ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-200 text-slate-600 hover:border-brand-300 hover:text-brand-700'">
                  <dio-icon [name]="plan.has(m.key) ? 'check' : 'plus'" class="size-3.5" [stroke]="2.4" />
                  {{ plan.has(m.key) ? 'En mi plan' : 'Añadir a mi plan' }}
                </button>
              </div>
              <span class="chip mt-6 w-fit ring-1 ring-inset" [class]="m.tone.chip">{{ m.key }} · {{ m.area }}</span>
              <h3 class="mt-3 text-xl font-bold tracking-tight text-slate-950">{{ m.name }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ m.summary }}</p>

              <div class="mt-5 flex-1 rounded-2xl bg-slate-50 p-4">
                <p class="text-[10px] font-bold uppercase tracking-widest text-slate-400">{{ mode() === 'solo' ? 'Valor operando solo' : 'Al conectarlo' }}</p>
                @if (mode() === 'solo') {
                  <ul class="mt-2.5 grid gap-2">
                    @for (v of m.value; track v) {
                      <li class="flex gap-2 text-sm text-slate-700"><dio-icon name="check" class="mt-0.5 size-4" [class]="m.tone.text" [stroke]="2.4" />{{ v }}</li>
                    }
                  </ul>
                } @else {
                  <p class="mt-2.5 flex gap-2 text-sm text-slate-700"><dio-icon name="spark" class="mt-0.5 size-4" [class]="m.tone.text" />{{ m.connects }}</p>
                }
              </div>
            </article>
          }

          <!-- Tarjeta para ir al configurador -->
          <a dioReveal="350" routerLink="/" fragment="suscripcion"
            class="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-ink-950 p-7 text-white">
            <div class="pointer-events-none absolute -bottom-20 -right-20 size-64 rounded-full bg-brand-600/50 blur-3xl transition duration-500 group-hover:bg-accent-500/40"></div>
            <div class="relative">
              <p class="eyebrow-dark">Su combinación</p>
              <p class="mt-3 text-2xl font-extrabold tracking-tight">
                @if (plan.count()) { {{ plan.count() }} {{ plan.count() === 1 ? 'módulo elegido' : 'módulos elegidos' }} } @else { Arme su suite }
              </p>
              <p class="mt-2 text-sm text-slate-400">
                @if (plan.links()) { {{ plan.links() }} {{ plan.links() === 1 ? 'conexión nativa' : 'conexiones nativas' }} entre ellos. } @else { Añada módulos y vea cómo se conectan. }
              </p>
              <div class="mt-5 flex flex-wrap gap-2">
                @for (m of modules; track m.key) {
                  <button type="button" (click)="$event.preventDefault(); $event.stopPropagation(); plan.toggle(m.key)"
                    class="flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition"
                    [class]="plan.has(m.key) ? 'border-accent-300/50 bg-white/15 text-white' : 'border-white/10 text-slate-500 hover:text-slate-200'">
                    <span class="size-2 rounded-full" [class]="plan.has(m.key) ? m.tone.dot : 'bg-slate-600'"></span>{{ m.key }}
                  </button>
                }
              </div>
            </div>
            <span class="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent-300">
              Ir al configurador <dio-icon name="arrow" class="size-4 transition group-hover:translate-x-1" />
            </span>
          </a>
        </div>

        <div dioReveal class="mt-14">
          <div class="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p class="eyebrow">Capacidades afines activables</p>
              <h3 class="mt-2 text-xl font-bold text-slate-950">Amplíe el alcance de su suscripción</h3>
            </div>
            <p class="text-sm text-slate-500">Se acoplan a cualquier combinación base.</p>
          </div>
          <div class="mt-6 grid gap-4 md:grid-cols-3">
            @for (a of addons; track a.name) {
              <div class="flex gap-4 rounded-2xl border border-dashed border-slate-300 bg-white/60 p-5 transition hover:border-brand-300 hover:bg-white">
                <span class="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-600"><dio-icon [name]="a.icon" class="size-5" /></span>
                <span>
                  <span class="block text-sm font-bold text-slate-900">{{ a.name }}</span>
                  <span class="mt-1 block text-sm text-slate-500">{{ a.text }}</span>
                </span>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class CatalogComponent {
  readonly plan = inject(PlanService);
  readonly modules = MODULES;
  readonly addons = ADDONS;
  readonly modes = [
    { id: 'solo', label: 'Contratación individual' },
    { id: 'suite', label: 'En conjunto · Suite' },
  ] as const;
  readonly mode = signal<'solo' | 'suite'>('solo');
}
