import { Injectable, computed, signal } from '@angular/core';
import { ModuleKey } from './data';

/** Módulos que la persona va armando en su suscripción (catálogo, sinergias y formulario). */
@Injectable({ providedIn: 'root' })
export class PlanService {
  readonly selected = signal<ModuleKey[]>([]);
  readonly count = computed(() => this.selected().length);
  /** Conexiones nativas entre módulos elegidos: n·(n−1)/2. */
  readonly links = computed(() => (this.count() * (this.count() - 1)) / 2);

  has(key: ModuleKey): boolean {
    return this.selected().includes(key);
  }

  toggle(key: ModuleKey): void {
    this.selected.update((list) => (list.includes(key) ? list.filter((k) => k !== key) : [...list, key]));
  }

  set(keys: ModuleKey[]): void {
    this.selected.set([...keys]);
  }
}
