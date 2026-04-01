import {
  Component,
  HostListener,
  OnInit,
  signal,
  ChangeDetectionStrategy,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatRippleModule } from '@angular/material/core';

interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; desc: string }[];
}

@Component({
  selector: 'hts-navbar',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    NgClass,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatRippleModule,
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent implements OnInit {
  scrolled = signal(false);
  mobileOpen = signal(false);
  activeDropdown = signal<string | null>(null);

  navItems: NavItem[] = [
    {
      label: 'Platform',
      href: '#pillars',
      children: [
        { label: 'Software Engineering', href: '#pillars', desc: 'Mission-critical systems architecture' },
        { label: 'AI Systems', href: '#ai-platform', desc: 'Sovereign enterprise intelligence' },
        { label: 'Industrial IoT', href: '#iot', desc: 'Physical-digital integration' },
      ],
    },
    {
      label: 'Industry Solutions',
      href: '#industries',
      children: [
        { label: 'Healthcare', href: '#industries', desc: 'Clinical & medical systems' },
        { label: 'Manufacturing', href: '#industries', desc: 'Autonomous production intelligence' },
        { label: 'Civil Engineering', href: '#industries', desc: 'Built infrastructure systems' },
        { label: 'Supply Chain', href: '#industries', desc: 'End-to-end logistics visibility' },
        { label: 'Hospitality', href: '#industries', desc: 'Restaurant & service operations' },
        { label: 'Retail', href: '#industries', desc: 'Unified commerce architecture' },
        { label: 'Education', href: '#industries', desc: 'Adaptive learning platforms' },
      ],
    },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Intelligence Reports', href: '#' },
    { label: 'About', href: '#' },
  ];

  ngOnInit(): void {}

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 60);
  }

  toggleMobile(): void {
    this.mobileOpen.update((v) => !v);
  }

  openDropdown(label: string): void {
    this.activeDropdown.set(label);
  }

  closeDropdown(): void {
    this.activeDropdown.set(null);
  }

  scrollTo(id: string): void {
    const el = document.querySelector(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
