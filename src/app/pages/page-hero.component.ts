import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Banda oscura de cabecera para las páginas secundarias. */
@Component({
  selector: 'dio-page-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="relative isolate overflow-hidden bg-ink-950 pb-16 pt-36 text-white">
      <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div class="absolute -left-32 -top-20 size-[28rem] rounded-full bg-brand-600/35 blur-[110px]"></div>
        <div class="absolute -right-20 top-10 size-[22rem] rounded-full bg-accent-500/20 blur-[110px]"></div>
        <div class="grid-bg absolute inset-0"></div>
      </div>
      <div class="container-x max-w-4xl">
        <p class="eyebrow-dark">{{ eyebrow() }}</p>
        <h1 class="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{{ title() }}</h1>
        <p class="mt-4 max-w-2xl text-lg text-slate-400"><ng-content /></p>
      </div>
    </section>
  `,
})
export class PageHeroComponent {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
}
