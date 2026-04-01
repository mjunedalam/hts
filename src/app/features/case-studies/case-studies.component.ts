import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { RevealDirective } from '../../shared/directives/reveal.directive';

export interface CaseStudy {
  industry: string;
  category: string;
  accentColor: string;
  title: string;
  challenge: string;
  solution: string;
  outcomes: { value: string; label: string; sub: string }[];
  tags: string[];
}

@Component({
  selector: 'hts-case-studies',
  standalone: true,
  imports: [MatIconModule, MatChipsModule, RevealDirective],
  templateUrl: './case-studies.component.html',
  styleUrl: './case-studies.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaseStudiesComponent {
  cases: CaseStudy[] = [
    {
      industry: 'Healthcare',
      category: 'AI Diagnostics & Clinical Intelligence',
      accentColor: 'var(--hts-crimson)',
      title: 'Reducing Diagnostic Latency Across a Multi-Site Clinical Network',
      challenge: 'A regional hospital group operating across six facilities required a unified patient data infrastructure and an AI-assisted triage layer that could operate within strict medical data sovereignty requirements — without centralizing sensitive patient information.',
      solution: 'We engineered a federated ML pipeline capable of processing imaging data and clinical records at each site independently, surfacing prioritized triage recommendations to clinical staff through a unified dashboard governed by role-based access controls.',
      outcomes: [
        { value: '41%', label: 'Reduction in triage latency', sub: 'Across all facilities' },
        { value: '6', label: 'Integrated clinical sites', sub: 'Unified dashboard' },
        { value: '100%', label: 'Data sovereignty maintained', sub: 'Zero centralization' },
      ],
      tags: ['Federated ML', 'Clinical AI', 'HIPAA Architecture', 'Computer Vision'],
    },
    {
      industry: 'Manufacturing',
      category: 'Autonomous Systems & Predictive Intelligence',
      accentColor: 'var(--hts-cobalt-light)',
      title: 'Deploying Predictive Maintenance Intelligence Across a High-Volume Production Line',
      challenge: 'A precision manufacturing client was sustaining significant unplanned downtime due to reactive maintenance practices. 140 machine units across three production lines had no real-time telemetry, no failure prediction capability, and no centralized performance visibility.',
      solution: 'We integrated an edge-deployed sensor network across all 140 machine units and developed a predictive failure model that surfaces maintenance requirements 72–120 hours in advance with documented confidence thresholds, feeding into an automated work-order generation system.',
      outcomes: [
        { value: '67%', label: 'Reduction in unplanned downtime', sub: 'Year one post-deployment' },
        { value: '140', label: 'Machine units monitored', sub: 'Real-time telemetry' },
        { value: '72h', label: 'Advance failure warning', sub: 'Average lead time' },
      ],
      tags: ['Edge Computing', 'Predictive Maintenance', 'IIoT', 'Time-Series ML'],
    },
  ];
}
