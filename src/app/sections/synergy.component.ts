import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MODULE_BY_KEY, ModuleKey, SCENARIOS } from '../shared/data';
import { IconComponent } from '../shared/icon.component';
import { PlanService } from '../shared/plan.service';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'dio-synergy',
  imports: [IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="sinergias" class="relative overflow-hidden bg-slate-50 py-24 lg:py-32">
      <div class="container-x">
        <div dioReveal class="mx-auto max-w-3xl text-center">
          <p class="eyebrow justify-center"><span class="h-px w-6 bg-brand-500"></span> Efecto multiplicador <span class="h-px w-6 bg-brand-500"></span></p>
          <h2 class="h-section">Qué pasa cuando sus sistemas <span class="text-gradient-dark">operan conectados</span></h2>
          <p class="lead">Elija una combinación y vea cómo se encadenan los procesos, sin recapturas ni puntos ciegos.</p>
        </div>

        <div dioReveal="80" class="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Combinaciones">
          @for (s of scenarios; track s.id) {
            <button type="button" role="tab" [attr.aria-selected]="s.id === current().id" (click)="pick(s.id)"
              class="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-bold transition"
              [class]="s.id === current().id ? 'border-transparent bg-ink-950 text-white shadow-lg shadow-ink-950/20' : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-700'">
              @for (k of s.modules; track k; let last = $last) {
                <span>{{ k }}</span>@if (!last) {<span class="opacity-40">+</span>}
              }
            </button>
          }
        </div>

        @for (s of [current()]; track s.id) {
          <div class="mt-10 animate-fade-up overflow-hidden rounded-[2rem] bg-ink-950 p-6 text-white shadow-2xl shadow-brand-900/20 sm:p-10">
            <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div class="flex gap-2">
                  @for (k of s.modules; track k) {
                    <span class="grid size-9 place-items-center rounded-xl bg-gradient-to-br text-white" [class]="tone(k)"><dio-icon [name]="icon(k)" class="size-4" /></span>
                  }
                </div>
                <h3 class="mt-4 text-xl font-bold sm:text-2xl">{{ s.title }}</h3>
              </div>
              <button type="button" (click)="load(s.modules)" class="btn-accent shrink-0">
                <dio-icon [name]="loaded() ? 'check' : 'plus'" class="size-4" [stroke]="2.4" /> {{ loaded() ? 'Cargada en mi suscripción' : 'Cargar esta combinación' }}
              </button>
            </div>

            <ol class="relative mt-10 grid gap-4 lg:grid-cols-4">
              <div class="absolute left-[12.5%] right-[12.5%] top-5 hidden h-px bg-gradient-to-r from-brand-500 via-fuchsia-400 to-accent-400 lg:block" aria-hidden="true"></div>
              @for (st of s.steps; track $index; let i = $index) {
                <li class="relative animate-fade-up" [style.animation-delay.ms]="i * 120">
                  <span class="relative z-10 mx-auto grid size-10 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-extrabold shadow-lg shadow-brand-600/40 lg:mx-auto">{{ i + 1 }}</span>
                  <div class="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-white/20 hover:bg-white/[0.07]">
                    <span class="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold tracking-wider text-accent-200">{{ st.mod }}</span>
                    <p class="mt-3 font-bold">{{ st.title }}</p>
                    <p class="mt-1.5 text-sm leading-relaxed text-slate-400">{{ st.text }}</p>
                  </div>
                </li>
              }
            </ol>

            <p class="mt-8 flex items-start gap-3 rounded-2xl border border-accent-400/20 bg-accent-400/10 p-4 text-sm text-accent-100">
              <dio-icon name="spark" class="mt-0.5 size-5 text-accent-300" /><span><strong class="text-white">Resultado:</strong> {{ s.result }}</span>
            </p>
          </div>
        }
      </div>
    </section>
  `,
})
export class SynergyComponent {
  private readonly plan = inject(PlanService);
  readonly scenarios = SCENARIOS;
  readonly selected = signal(SCENARIOS[0].id);
  readonly current = computed(() => SCENARIOS.find((s) => s.id === this.selected())!);
  readonly loaded = computed(() => {
    const sel = this.plan.selected();
    return this.current().modules.every((k) => sel.includes(k)) && sel.length === this.current().modules.length;
  });

  pick(id: string): void { this.selected.set(id); }
  load(keys: ModuleKey[]): void { this.plan.set(keys); }
  tone(k: ModuleKey): string { return MODULE_BY_KEY[k].tone.icon; }
  icon(k: ModuleKey) { return MODULE_BY_KEY[k].icon; }
}
