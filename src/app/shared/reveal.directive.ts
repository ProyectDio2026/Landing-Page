import { Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

/** Muestra el elemento con una transición cuando entra en pantalla. */
@Directive({ selector: '[dioReveal]', host: { class: 'reveal' } })
export class RevealDirective {
  readonly delay = input(0, { alias: 'dioReveal', transform: (v: unknown) => Number(v) || 0 });

  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    afterNextRender(() => {
      el.style.transitionDelay = `${this.delay()}ms`;
      if (!('IntersectionObserver' in window)) return el.classList.add('is-visible');
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
          if (e.isIntersecting) { el.classList.add('is-visible'); io.disconnect(); }
        }),
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
      );
      io.observe(el);
    });
  }
}
