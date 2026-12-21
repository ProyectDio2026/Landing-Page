import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/header.component';
import { FooterComponent } from './shared/footer.component';

@Component({
  selector: 'dio-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <a href="#contenido" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold">Saltar al contenido</a>
    <dio-header />
    <main id="contenido"><router-outlet /></main>
    <dio-footer />
  `,
})
export class AppComponent {}
