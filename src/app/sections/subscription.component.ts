import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MODULES, PLAN_STEPS } from '../shared/data';
import { IconComponent } from '../shared/icon.component';
import { PlanService } from '../shared/plan.service';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'dio-subscription',
  imports: [FormsModule, IconComponent, RevealDirective, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="suscripcion" class="relative bg-white py-24 lg:py-32">
      <div class="container-x">
        <div dioReveal class="mx-auto max-w-3xl text-center">
          <p class="eyebrow justify-center"><span class="h-px w-6 bg-brand-500"></span> Esquema comercial flexible <span class="h-px w-6 bg-brand-500"></span></p>
          <h2 class="h-section">Una suscripción que <span class="text-gradient-dark">evoluciona con su operación</span></h2>
          <p class="lead">Sin licencias rígidas ni proyectos monolíticos interminables.</p>
        </div>

        <ol class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          @for (s of steps; track s.title; let i = $index) {
            <li [dioReveal]="i * 80" class="card group relative overflow-hidden p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5">
              <span class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 to-accent-400 opacity-0 transition group-hover:opacity-100"></span>
              <span class="relative grid size-10 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-accent-500 text-sm font-extrabold text-white">0{{ i + 1 }}</span>
              <h3 class="relative mt-5 font-bold text-slate-950">{{ s.title }}</h3>
              <p class="relative mt-2 text-sm leading-relaxed text-slate-600">{{ s.text }}</p>
            </li>
          }
        </ol>

        <div id="contacto" dioReveal class="mt-16 grid overflow-hidden rounded-[2rem] border border-slate-200 shadow-2xl shadow-brand-900/10 lg:grid-cols-[0.9fr_1.1fr]">
          <!-- Configurador -->
          <div class="relative overflow-hidden bg-ink-950 p-8 text-white sm:p-10">
            <div class="pointer-events-none absolute -left-20 -top-20 size-72 rounded-full bg-brand-600/40 blur-3xl"></div>
            <div class="pointer-events-none absolute -bottom-24 right-0 size-72 rounded-full bg-accent-500/25 blur-3xl"></div>
            <div class="relative">
              <p class="eyebrow-dark">Configurador rápido</p>
              <h3 class="mt-3 text-2xl font-extrabold tracking-tight">Arme su combinación</h3>
              <p class="mt-2 text-sm text-slate-400">Toque los módulos para sumarlos o quitarlos.</p>

              <div class="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                @for (m of modules; track m.key) {
                  <button type="button" (click)="plan.toggle(m.key)" [attr.aria-pressed]="plan.has(m.key)"
                    class="flex items-center gap-2.5 rounded-2xl border p-3 text-left transition"
                    [class]="plan.has(m.key) ? 'border-accent-300/60 bg-white/10 shadow-lg ' + m.tone.glow : 'border-white/10 hover:border-white/25 hover:bg-white/5'">
                    <span class="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br" [class]="m.tone.icon"><dio-icon [name]="m.icon" class="size-4" /></span>
                    <span class="min-w-0">
                      <span class="block text-sm font-extrabold">{{ m.key }}</span>
                      <span class="block truncate text-[10px] text-slate-400">{{ m.area }}</span>
                    </span>
                  </button>
                }
              </div>

              <div class="mt-8">
                <div class="flex items-end justify-between text-sm">
                  <span class="font-semibold">Nivel de integración</span>
                  <span class="font-extrabold text-accent-300">{{ levelLabel() }}</span>
                </div>
                <div class="mt-2.5 h-2.5 overflow-hidden rounded-full bg-white/10">
                  <div class="h-full rounded-full bg-gradient-to-r from-brand-500 via-fuchsia-400 to-accent-400 transition-all duration-700" [style.width.%]="plan.count() * 20"></div>
                </div>
                <p class="mt-3 text-sm text-slate-400">
                  @if (plan.count() === 0) { Elija uno o más sistemas para ver el nivel de integración. }
                  @else if (plan.count() === 1) { Un dominio activo, listo para conectarse cuando sume otro. }
                  @else { {{ plan.links() }} conexiones nativas entre {{ plan.count() }} módulos, sobre el mismo núcleo de datos. }
                </p>
              </div>
            </div>
          </div>

          <!-- Formulario de contacto -->
          <form class="grid gap-5 bg-white p-8 sm:p-10" (ngSubmit)="send()" #f="ngForm" novalidate>
            <div>
              <h3 class="text-2xl font-extrabold tracking-tight text-slate-950">Solicite su propuesta y una demo</h3>
              <p class="mt-1.5 text-sm text-slate-500">Un arquitecto de DIO le contactará con la hoja de ruta para su combinación.</p>
            </div>
            <div class="grid gap-4 sm:grid-cols-2">
              <label class="label">Nombre<input class="control normal-case tracking-normal" name="nombre" [(ngModel)]="lead.nombre" required autocomplete="name" placeholder="Ej. Alejandra Mendoza"></label>
              <label class="label">Correo corporativo<input class="control normal-case tracking-normal" name="correo" type="email" [(ngModel)]="lead.correo" required email autocomplete="email" placeholder="nombre@empresa.com"></label>
              <label class="label">Organización<input class="control normal-case tracking-normal" name="empresa" [(ngModel)]="lead.empresa" required autocomplete="organization" placeholder="Nombre de la empresa"></label>
              <label class="label">Área o rol<input class="control normal-case tracking-normal" name="cargo" [(ngModel)]="lead.cargo" autocomplete="organization-title" placeholder="Operaciones, TI, Finanzas…"></label>
            </div>

            <fieldset>
              <legend class="text-xs font-semibold uppercase tracking-wider text-slate-500">Modalidad de adopción</legend>
              <div class="mt-2 grid gap-2 sm:grid-cols-2">
                @for (o of modalities; track o.id) {
                  <label class="flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition has-[:checked]:border-brand-500 has-[:checked]:bg-brand-50/60 hover:border-brand-300">
                    <input type="radio" name="modalidad" [value]="o.id" [(ngModel)]="lead.modalidad" class="mt-1 accent-brand-600">
                    <span><span class="block text-sm font-bold text-slate-900">{{ o.title }}</span><span class="block text-xs text-slate-500">{{ o.text }}</span></span>
                  </label>
                }
              </div>
            </fieldset>

            <p class="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
              <strong class="text-slate-900">Módulos:</strong>
              @if (plan.count()) { {{ plan.selected().join(' · ') }} } @else { ninguno aún (puede elegirlos a la izquierda o conversarlo en la demo) }
            </p>

            <label class="flex items-start gap-3 text-sm text-slate-600">
              <input type="checkbox" name="privacidad" [(ngModel)]="lead.privacidad" required class="mt-0.5 size-4 accent-brand-600">
              <span>Autorizo el tratamiento de mis datos según la <a routerLink="/privacidad" class="font-semibold text-brand-700 underline-offset-2 hover:underline">política de privacidad</a>.</span>
            </label>
            <!-- Trampa para bots: las personas no la ven -->
            <input type="text" name="sitio" [(ngModel)]="lead.sitio" tabindex="-1" autocomplete="off" class="absolute -left-[9999px] size-px opacity-0" aria-hidden="true">

            @if (error()) { <p class="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800" role="alert">{{ error() }}</p> }

            <button type="submit" class="btn-primary w-full !py-3.5 !text-base" [disabled]="sending()">
              @if (sending()) { Enviando… } @else { Solicitar propuesta <dio-icon name="arrow" class="size-4" [stroke]="2.2" /> }
            </button>
          </form>
        </div>
      </div>
    </section>
  `,
})
export class SubscriptionComponent {
  readonly plan = inject(PlanService);
  private readonly router = inject(Router);
  readonly steps = PLAN_STEPS;
  readonly modules = MODULES;
  readonly modalities = [
    { id: 'gradual', title: 'Gradual', text: 'Empezar por un dominio y crecer.' },
    { id: 'suite', title: 'Suite', text: 'Activar varios módulos juntos.' },
  ];
  readonly lead = { nombre: '', correo: '', empresa: '', cargo: '', modalidad: 'gradual', privacidad: false, sitio: '' };
  readonly sending = signal(false);
  readonly error = signal('');
  readonly levelLabel = computed(() => ['Sin módulos', 'Individual', 'Conectado', 'Integrado', 'Suite avanzada', 'Suite completa'][this.plan.count()]);

  async send(): Promise<void> {
    const l = this.lead;
    this.error.set('');
    if (!l.nombre.trim() || !l.empresa.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(l.correo)) {
      this.error.set('Revise su nombre, correo y organización.');
      return;
    }
    if (!l.privacidad) {
      this.error.set('Necesitamos su autorización de tratamiento de datos para contactarle.');
      return;
    }
    this.sending.set(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...l, modulos: this.plan.selected(), origen: 'landing' }),
      });
      if (res.status === 429) throw new Error('Demasiadas solicitudes seguidas. Intente de nuevo en unos minutos.');
      if (!res.ok) throw new Error('No pudimos enviar la solicitud. Revise los datos e intente de nuevo.');
      await this.router.navigateByUrl('/gracias');
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'No pudimos enviar la solicitud.');
    } finally {
      this.sending.set(false);
    }
  }
}
