import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FAQ } from '../shared/data';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'dio-faq',
  imports: [IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="preguntas" class="bg-slate-50 py-24 lg:py-32">
      <div class="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div dioReveal>
          <p class="eyebrow"><span class="h-px w-6 bg-brand-500"></span> Preguntas frecuentes</p>
          <h2 class="h-section">Lo que suelen preguntarnos</h2>
          <p class="lead">¿Tiene otra duda? Escríbanos desde el formulario y la resolvemos en la demo.</p>
        </div>
        <div class="grid gap-3">
          @for (f of faq; track f.q; let i = $index) {
            <div [dioReveal]="i * 50" class="card overflow-hidden transition" [class]="open() === i ? '!border-brand-200 shadow-lg shadow-brand-900/5' : ''">
              <h3>
                <button type="button" class="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-bold text-slate-900"
                  [attr.aria-expanded]="open() === i" [attr.aria-controls]="'faq-' + i" (click)="open.set(open() === i ? -1 : i)">
                  {{ f.q }}
                  <span class="grid size-8 shrink-0 place-items-center rounded-full transition" [class]="open() === i ? 'rotate-180 bg-brand-600 text-white' : 'bg-slate-100 text-slate-500'">
                    <dio-icon name="chevron" class="size-4" [stroke]="2.4" />
                  </span>
                </button>
              </h3>
              <div [id]="'faq-' + i" class="grid transition-all duration-300" [class]="open() === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'">
                <p class="overflow-hidden px-6 text-slate-600" [class]="open() === i ? 'pb-6' : ''">{{ f.a }}</p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class FaqComponent {
  readonly faq = FAQ;
  readonly open = signal(0);
}
