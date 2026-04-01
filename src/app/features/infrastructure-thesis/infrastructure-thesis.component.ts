import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'hts-infrastructure-thesis',
  standalone: true,
  imports: [RevealDirective, MatIconModule],
  templateUrl: './infrastructure-thesis.component.html',
  styleUrl: './infrastructure-thesis.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InfrastructureThesisComponent {}
