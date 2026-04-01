import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'hts-ai-platform',
  standalone: true,
  imports: [MatIconModule, RevealDirective],
  templateUrl: './ai-platform.component.html',
  styleUrl: './ai-platform.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AiPlatformComponent {
  pillars = [
    { icon: 'hub', title: 'Federated Learning', desc: 'Models trained without centralizing sensitive data across sites' },
    { icon: 'dns', title: 'On-Premise Deployment', desc: 'Full inference stack within your own infrastructure perimeter' },
    { icon: 'fact_check', title: 'Audit-Ready Pipelines', desc: 'Every decision logged, versioned, and explainable on demand' },
    { icon: 'loop', title: 'Continuous Adaptation', desc: 'Models that update incrementally without full retraining cycles' },
    { icon: 'lock', title: 'Data Sovereignty', desc: 'Your operational intelligence never leaves your environment' },
    { icon: 'speed', title: 'Edge Inference', desc: 'Sub-millisecond decisions at the point of operation' },
  ];
}
