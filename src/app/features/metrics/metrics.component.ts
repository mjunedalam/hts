import {
  Component,
  OnInit,
  signal,
  ChangeDetectionStrategy,
  ElementRef,
} from '@angular/core';
import { RevealDirective } from '../../shared/directives/reveal.directive';

interface Metric {
  value: number;
  suffix: string;
  label: string;
  sub: string;
  display: ReturnType<typeof signal<string>>;
}

@Component({
  selector: 'hts-metrics',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './metrics.component.html',
  styleUrl: './metrics.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MetricsComponent implements OnInit {
  private observer!: IntersectionObserver;
  private animated = false;

  metrics: Metric[] = [
    { value: 140,  suffix: '+',  label: 'Enterprise Deployments',      sub: 'Across 7 verticals',            display: signal('0') },
    { value: 99.97,suffix: '%',  label: 'System Uptime SLA',           sub: 'Mission-critical environments', display: signal('0') },
    { value: 2.4,  suffix: 'M+', label: 'Sensor Data Points / Day',    sub: 'Processed across IoT fleet',    display: signal('0') },
    { value: 18,   suffix: '',   label: 'Years Engineering Practice',   sub: 'Institutional-grade expertise', display: signal('0') },
  ];

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !this.animated) {
          this.animated = true;
          this.animateCounters();
          this.observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    this.observer.observe(this.el.nativeElement);
  }

  private animateCounters(): void {
    this.metrics.forEach((metric) => {
      const duration = 1800;
      const steps = 60;
      const stepDuration = duration / steps;
      let current = 0;

      const timer = setInterval(() => {
        current++;
        const progress = current / steps;
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = metric.value * eased;

        if (metric.suffix === '%') {
          metric.display.set(val.toFixed(2));
        } else if (metric.suffix === 'M+') {
          metric.display.set(val.toFixed(1));
        } else {
          metric.display.set(Math.round(val).toString());
        }

        if (current >= steps) {
          clearInterval(timer);
          if (metric.suffix === '%') metric.display.set(metric.value.toFixed(2));
          else if (metric.suffix === 'M+') metric.display.set(metric.value.toFixed(1));
          else metric.display.set(metric.value.toString());
        }
      }, stepDuration);
    });
  }
}
