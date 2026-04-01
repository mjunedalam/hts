import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatRippleModule } from '@angular/material/core';
import { RevealDirective } from '../../shared/directives/reveal.directive';

export interface Pillar {
  icon: string;
  label: string;
  title: string;
  body: string;
  features: string[];
  cta: string;
  ctaHref: string;
  accentClass: string;
}

@Component({
  selector: 'hts-pillars',
  standalone: true,
  imports: [MatCardModule, MatIconModule, MatRippleModule, RevealDirective],
  templateUrl: './pillars.component.html',
  styleUrl: './pillars.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PillarsComponent {
  pillars: Pillar[] = [
    {
      icon: 'code',
      label: 'Engineering Practice',
      title: 'Enterprise Software Engineering',
      body: 'We architect and deploy mission-critical software systems built for institutional scale — from custom ERP frameworks and clinical management platforms to full-stack operational suites. Our engineering practice is governed by fault-tolerant design principles, regulatory compliance frameworks, and the absolute requirement for system continuity.',
      features: [
        'Custom ERP & platform architecture',
        'API-first, microservices design',
        'Regulatory compliance frameworks',
        'Performance at institutional scale',
      ],
      cta: 'Engineering Capabilities',
      ctaHref: '#pillars',
      accentClass: 'accent-cobalt',
    },
    {
      icon: 'psychology',
      label: 'Intelligence Systems',
      title: 'Artificial Intelligence Systems',
      body: 'Our AI practice operates at the institutional level — not as isolated model deployments, but as embedded intelligence architectures that learn, adapt, and optimize within your operational environment. Each system is built with data sovereignty and auditability as design axioms, not afterthoughts.',
      features: [
        'Predictive analytics engines',
        'Computer vision & NLP pipelines',
        'Federated learning architecture',
        'On-premise model deployment',
      ],
      cta: 'AI Architecture',
      ctaHref: '#ai-platform',
      accentClass: 'accent-gold',
    },
    {
      icon: 'sensors',
      label: 'Physical-Digital Integration',
      title: 'Industrial IoT Infrastructure',
      body: 'We design and deploy sensor networks, edge computing architectures, and physical-digital integration systems that give your operational environment a nervous system — the capacity to observe, measure, and respond in real time. Engineered for regulated, high-stakes environments.',
      features: [
        'Enterprise sensor network design',
        'Edge computing & real-time telemetry',
        'Predictive maintenance systems',
        'Digital twin architecture',
      ],
      cta: 'IoT Infrastructure',
      ctaHref: '#iot',
      accentClass: 'accent-teal',
    },
  ];
}
