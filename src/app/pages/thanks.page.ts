import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PORTAL_LOGIN_URL } from '../config';
import { PageHeroComponent } from './page-hero.component';

@Component({
  selector: 'dio-thanks',
  imports: [PageHeroComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dio-page-hero eyebrow="¡Gracias!" title="Solicitud recibida">
      El equipo de arquitectura de DIO revisará los módulos que indicaste y te contactará para preparar la demo.
    </dio-page-hero>
    <section class="bg-white py-16">
      <div class="container-x flex max-w-4xl flex-wrap gap-3">
        <a routerLink="/" class="btn-primary">Volver al inicio</a>
        <a routerLink="/" fragment="sinergias" class="btn-outline">Explorar sinergias</a>
        <a [href]="loginUrl" class="btn-outline">Ingresar al portal</a>
      </div>
    </section>
  `,
})
export class ThanksPage {
  readonly loginUrl = PORTAL_LOGIN_URL;
}
