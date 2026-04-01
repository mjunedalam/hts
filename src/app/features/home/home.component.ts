import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { HeroComponent } from '../hero/hero.component';
import { InfrastructureThesisComponent } from '../infrastructure-thesis/infrastructure-thesis.component';
import { PillarsComponent } from '../pillars/pillars.component';
import { CaseStudiesComponent } from '../case-studies/case-studies.component';
import { TrustSignalsComponent } from '../trust-signals/trust-signals.component';
import { IndustrySolutionsComponent } from '../industry-solutions/industry-solutions.component';
import { AiPlatformComponent } from '../ai-platform/ai-platform.component';
import { IotSectionComponent } from '../iot-section/iot-section.component';
import { MetricsComponent } from '../metrics/metrics.component';
import { CtaSectionComponent } from '../cta-section/cta-section.component';

@Component({
  selector: 'hts-home',
  standalone: true,
  imports: [
    NavbarComponent,
    FooterComponent,
    HeroComponent,
    InfrastructureThesisComponent,
    PillarsComponent,
    CaseStudiesComponent,
    TrustSignalsComponent,
    IndustrySolutionsComponent,
    AiPlatformComponent,
    IotSectionComponent,
    MetricsComponent,
    CtaSectionComponent,
  ],
  template: `
    <hts-navbar />
    <main>
      <hts-hero />
      <hts-infrastructure-thesis />
      <hts-pillars />
      <hts-case-studies />
      <hts-trust-signals />
      <hts-industry-solutions />
      <hts-ai-platform />
      <hts-iot-section />
      <hts-metrics />
      <hts-cta-section />
    </main>
    <hts-footer />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {}
