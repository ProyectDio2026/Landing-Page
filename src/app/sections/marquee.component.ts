import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CAPABILITIES } from '../shared/data';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';

/** Carrusel infinito de capacidades + cifras de la plataforma. */
@Component({
  selector: 'dio-marquee',
  imports: [IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="relative border-y border-slate-200/70 bg-white py-14" aria-label="Capacidades de la plataforma">
      <div class="container-x grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
        @for (s of stats; track s.label; let i = $index) {
          <div [dioReveal]="i * 80" class="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <span class="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-50 to-accent-50 text-brand-600 ring-1 ring-inset ring-brand-100">
              <dio-icon [name]="s.icon" class="size-6" />
            </span>
            <span>
              <span class="block text-3xl font-extrabold tracking-tight text-slate-950">{{ s.value }}</span>
              <span class="block text-sm text-slate-500">{{ s.label }}</span>
            </span>
          </div>
        }
      </div>

      <div class="pause-on-hover edge-fade mt-12 grid gap-3 overflow-hidden">
        @for (row of rows; track $index; let r = $index) {
          <div class="flex w-max gap-3" [class]="r === 0 ? 'animate-marquee' : 'animate-marquee-rev'">
            @for (c of row; track $index) {
              <span class="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700">
                <span class="size-1.5 rounded-full" [class]="$index % 2 ? 'bg-accent-500' : 'bg-brand-500'"></span>{{ c }}
              </span>
            }
          </div>
        }
      </div>
    </section>
  `,
})
export class MarqueeComponent {
  readonly stats = [
    { value: '5', label: 'dominios EAS conectables', icon: 'layers' as const },
    { value: '1', label: 'núcleo de datos maestros', icon: 'database' as const },
    { value: '1', label: 'inicio de sesión para todo', icon: 'key' as const },
    { value: '2026', label: 'parámetros de nómina vigentes', icon: 'clock' as const },
  ];
  private readonly half = Math.ceil(CAPABILITIES.length / 2);
  /** Cada fila se duplica para que el desplazamiento sea continuo. */
  readonly rows = [CAPABILITIES.slice(0, this.half), CAPABILITIES.slice(this.half)].map((r) => [...r, ...r]);
}
