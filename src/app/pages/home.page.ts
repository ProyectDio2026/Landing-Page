import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CatalogComponent } from '../sections/catalog.component';
import { CtaComponent } from '../sections/cta.component';
import { FaqComponent } from '../sections/faq.component';
import { HeroComponent } from '../sections/hero.component';
import { MarqueeComponent } from '../sections/marquee.component';
import { ShowcaseComponent } from '../sections/showcase.component';
import { StandardsComponent } from '../sections/standards.component';
import { SubscriptionComponent } from '../sections/subscription.component';
import { SynergyComponent } from '../sections/synergy.component';

@Component({
  selector: 'dio-home',
  imports: [HeroComponent, MarqueeComponent, CatalogComponent, ShowcaseComponent, SynergyComponent, StandardsComponent, SubscriptionComponent, FaqComponent, CtaComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dio-hero />
    <dio-marquee />
    <dio-catalog />
    <dio-showcase />
    <dio-synergy />
    <dio-standards />
    <dio-subscription />
    <dio-faq />
    <dio-cta />
  `,
})
export class HomePage {}
