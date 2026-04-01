import {
  Component,
  OnInit,
  OnDestroy,
  signal,
  ChangeDetectionStrategy,
} from '@angular/core';
import { NgClass, NgStyle } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatRippleModule } from '@angular/material/core';

interface IndustryBar { name: string; pct: number; }

@Component({
  selector: 'hts-hero',
  standalone: true,
  imports: [NgClass, NgStyle, MatIconModule, MatRippleModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent implements OnInit, OnDestroy {
  wordIndex = signal(0);
  visible = signal(true);

  private intervalId?: ReturnType<typeof setInterval>;

  rotatingWords = [
    'Healthcare.',
    'Manufacturing.',
    'Civil Engineering.',
    'Supply Chain.',
    'Hospitality.',
    'Retail.',
    'Education.',
  ];

  industryBars: IndustryBar[] = [
    { name: 'Healthcare',    pct: 82 },
    { name: 'Manufacturing', pct: 74 },
    { name: 'Supply Chain',  pct: 68 },
    { name: 'Retail',        pct: 61 },
    { name: 'Civil Eng.',    pct: 55 },
    { name: 'Education',     pct: 47 },
    { name: 'Hospitality',   pct: 43 },
  ];

  ngOnInit(): void {
    this.intervalId = setInterval(() => {
      this.visible.set(false);
      setTimeout(() => {
        this.wordIndex.update((i) => (i + 1) % this.rotatingWords.length);
        this.visible.set(true);
      }, 400);
    }, 2600);
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  scrollToSection(id: string): void {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  get currentWord(): string {
    return this.rotatingWords[this.wordIndex()];
  }
}
