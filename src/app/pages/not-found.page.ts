import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeroComponent } from './page-hero.component';

@Component({
  selector: 'dio-not-found',
  imports: [PageHeroComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dio-page-hero eyebrow="Error 404" title="Esta página no existe">
      El enlace no corresponde a una sección de DIO.
    </dio-page-hero>
    <section class="bg-white py-16">
      <div class="container-x max-w-4xl"><a routerLink="/" class="btn-primary">Ir al inicio</a></div>
    </section>
  `,
})
export class NotFoundPage {}
