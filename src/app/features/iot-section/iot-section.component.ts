import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'hts-iot-section',
  standalone: true,
  imports: [MatIconModule, RevealDirective],
  templateUrl: './iot-section.component.html',
  styleUrl: './iot-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IotSectionComponent {
  capabilities = [
    { icon: 'sensors',       title: 'Sensor Network Design',     desc: 'Enterprise-grade deployment architecture for industrial and commercial environments' },
    { icon: 'memory',        title: 'Edge Computing Nodes',       desc: 'On-site processing that reduces latency from minutes to milliseconds' },
    { icon: 'timeline',      title: 'Real-Time Telemetry',        desc: 'Continuous streaming data pipelines from physical assets to decision systems' },
    { icon: 'account_tree',  title: 'Digital Twin Architecture',  desc: 'Live virtual replicas of physical assets for simulation and prediction' },
  ];

  nodes = ['Temperature', 'Vibration', 'Pressure', 'Flow Rate', 'Proximity', 'Vision'];
}
