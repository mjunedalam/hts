import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'hts-trust-signals',
  standalone: true,
  imports: [MatIconModule, RevealDirective],
  templateUrl: './trust-signals.component.html',
  styleUrl: './trust-signals.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrustSignalsComponent {
  badges = [
    { icon: 'health_and_safety', label: 'HIPAA Aligned',    desc: 'Clinical data architecture' },
    { icon: 'security',          label: 'ISO 27001',         desc: 'Operational security standard' },
    { icon: 'shield',            label: 'GDPR Ready',        desc: 'Data privacy by design' },
    { icon: 'verified',          label: 'SLA-Governed',      desc: 'Contractual performance thresholds' },
    { icon: 'gavel',             label: 'FERPA Compliant',   desc: 'Student data governance' },
    { icon: 'lock',              label: 'Zero Data Egress',  desc: 'Sovereignty guaranteed' },
  ];
}
