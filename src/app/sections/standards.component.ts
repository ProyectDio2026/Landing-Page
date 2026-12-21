import { ChangeDetectionStrategy, Component } from '@angular/core';
import { STANDARDS } from '../shared/data';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'dio-standards',
  imports: [IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="estandares" class="relative isolate overflow-hidden bg-ink-950 py-24 text-white lg:py-32">
      <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div class="absolute -right-40 -top-40 size-[34rem] rounded-full bg-brand-700/30 blur-[120px]"></div>
        <div class="absolute -bottom-40 left-0 size-[28rem] rounded-full bg-accent-600/20 blur-[120px]"></div>
        <div class="grid-bg absolute inset-0"></div>
      </div>
      <div class="container-x">
        <div dioReveal class="max-w-3xl">
          <p class="eyebrow-dark"><span class="h-px w-6 bg-accent-400"></span> Rigor arquitectónico y gobierno</p>
          <h2 class="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">Más allá del software: <span class="text-gradient">estándares y calidad del dato</span></h2>
          <p class="mt-4 text-lg text-slate-400">Una arquitectura unificada ordena la operación diaria, protege la información y prepara a la organización para crecer con control.</p>
        </div>

        <div class="mt-14 grid gap-5 lg:grid-cols-3">
          @for (s of standards; track s.title; let i = $index) {
            <article [dioReveal]="i * 100" class="group relative rounded-3xl bg-gradient-to-b from-white/15 to-white/[0.02] p-px transition duration-300 hover:from-brand-400/60 hover:to-accent-400/30">
              <div class="h-full rounded-[calc(1.5rem-1px)] bg-ink-900/95 p-7">
                <div class="flex items-center justify-between">
                  <span class="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-accent-500 shadow-lg shadow-brand-600/30"><dio-icon [name]="s.icon" class="size-6" /></span>
                  <span class="rounded-full border border-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">{{ s.tag }}</span>
                </div>
                <h3 class="mt-6 text-xl font-bold">{{ s.title }}</h3>
                <p class="mt-2 text-sm leading-relaxed text-slate-400">{{ s.text }}</p>
                <ul class="mt-6 grid gap-3 border-t border-white/10 pt-6">
                  @for (it of s.items; track it) {
                    <li class="flex gap-3 text-sm text-slate-300"><dio-icon name="check" class="mt-0.5 size-4 text-accent-300" [stroke]="2.6" />{{ it }}</li>
                  }
                </ul>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class StandardsComponent {
  readonly standards = STANDARDS;
}
