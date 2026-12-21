import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeroComponent } from './page-hero.component';

@Component({
  selector: 'dio-privacy',
  imports: [PageHeroComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dio-page-hero eyebrow="Ley 1581 de 2012" title="Política de tratamiento de datos personales">
      Esta política describe cómo se tratan los datos que envías a través del formulario comercial de DIO.
    </dio-page-hero>
    <section class="bg-white py-16">
      <div class="container-x max-w-4xl">
        <p class="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
          El responsable del tratamiento es el titular comercial de la marca DIO. La razón social, el NIT y el domicilio se completarán con los datos societarios definitivos antes de la publicación en producción.
        </p>
        <div class="mt-10 grid gap-5 md:grid-cols-2">
          @for (s of sections; track s.title) {
            <article class="card p-7">
              <h2 class="text-lg font-bold text-slate-950">{{ s.title }}</h2>
              <p class="mt-2 leading-relaxed text-slate-600">{{ s.text }}</p>
            </article>
          }
        </div>
        <a routerLink="/" class="btn-outline mt-10">← Volver al inicio</a>
      </div>
    </section>
  `,
})
export class PrivacyPage {
  readonly sections = [
    { title: 'Finalidad', text: 'Los datos se usan para contacto comercial, preparación de una demo o un diagnóstico, y seguimiento de la solicitud. No se usan para vender bases de datos ni para fines distintos a esa conversación comercial.' },
    { title: 'Datos recolectados', text: 'Nombre, correo, organización, área o rol, sistemas de interés y modalidad de adopción. El teléfono y la ciudad no se piden en este formulario.' },
    { title: 'Autorización', text: 'Al marcar la casilla del formulario autorizas el tratamiento para las finalidades descritas, conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013.' },
    { title: 'Derechos', text: 'Puedes conocer, actualizar, rectificar y solicitar la supresión de tus datos, así como revocar la autorización, cuando proceda. Para ejercer habeas data, usa el mismo formulario e indica “solicitud de datos personales” en el campo de rol.' },
    { title: 'Conservación y encargados', text: 'Los datos se conservan mientras sean necesarios para atender la solicitud comercial y las obligaciones legales aplicables. Si se usan proveedores de correo o de alojamiento, actuarán como encargados bajo instrucciones del responsable.' },
    { title: 'Oferta comercial', text: 'Esta página no constituye una oferta vinculante de precio. Cualquier propuesta se formaliza por escrito y, si hay contratación, mediante el acuerdo correspondiente.' },
  ];
}
