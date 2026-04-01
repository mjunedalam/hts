import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'hts-footer',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  year = new Date().getFullYear();

  columns = [
    {
      title: 'Platform',
      links: [
        { label: 'Software Engineering', href: '#' },
        { label: 'AI Systems',           href: '#' },
        { label: 'Industrial IoT',        href: '#' },
        { label: 'Platform Overview',     href: '#' },
        { label: 'Security & Governance', href: '#' },
      ],
    },
    {
      title: 'Industries',
      links: [
        { label: 'Healthcare',        href: '#' },
        { label: 'Manufacturing',     href: '#' },
        { label: 'Civil Engineering', href: '#' },
        { label: 'Supply Chain',      href: '#' },
        { label: 'Hospitality',       href: '#' },
        { label: 'Retail',            href: '#' },
        { label: 'Education',         href: '#' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Habibi',        href: '#' },
        { label: 'Leadership',           href: '#' },
        { label: 'Intelligence Reports', href: '#' },
        { label: 'Engineering Journal',  href: '#' },
        { label: 'Careers',              href: '#' },
        { label: 'Request Briefing',     href: '#' },
      ],
    },
  ];
}
