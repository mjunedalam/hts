# Habibi Technology Solutions — Enterprise Homepage

> Built with **Angular 20** · **Angular Material 20** · **SCSS Design System** · **Standalone Components** · **Signals**

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Angular 20 (Standalone, no NgModules) |
| UI Library | Angular Material 20 + Angular CDK |
| State | Angular Signals (`signal`, `computed`, `effect`) |
| Styling | SCSS + CSS Custom Properties design system |
| Fonts | Playfair Display · Syne · Space Mono (Google Fonts) |
| Icons | Material Icons |
| Change Detection | `OnPush` on every component |
| Routing | `provideRouter` + `withViewTransitions` |

---

## Project Structure

```
src/
├── main.ts                          # bootstrapApplication (Angular 20)
├── styles.scss                      # Global design system tokens + Material overrides
├── index.html
└── app/
    ├── app.component.ts             # Root — <router-outlet> only
    ├── app.config.ts                # provideRouter, provideAnimationsAsync
    ├── app.routes.ts                # Lazy-loaded HomeComponent
    ├── shared/
    │   ├── directives/
    │   │   └── reveal.directive.ts  # IntersectionObserver scroll-reveal
    │   └── components/
    │       ├── navbar/              # Sticky nav, Signal scroll state, dropdown menus
    │       └── footer/              # 4-column footer grid
    └── features/
        ├── home/                    # Orchestrator — imports all sections
        ├── hero/                    # Full-bleed hero, rotating industry words (Signals)
        ├── infrastructure-thesis/   # Editorial sticky-scroll section
        ├── pillars/                 # 3-column MatCard grid
        ├── case-studies/            # Alternating editorial case studies
        ├── trust-signals/           # Compliance badge grid
        ├── industry-solutions/      # MatTabGroup — 7 verticals with full content
        ├── ai-platform/             # Data sovereignty feature section
        ├── iot-section/             # Animated IoT diagram + capabilities
        ├── metrics/                 # Animated counters via IntersectionObserver + Signals
        └── cta-section/             # Terminal engagement CTA
```

---

## Getting Started

### Prerequisites

- **Node.js** 20+ (required by Angular 20)
- **npm** 9+ or **pnpm** / **yarn**
- **Angular CLI** 20

### 1. Install Angular CLI

```bash
npm install -g @angular/cli@20
```

### 2. Install Dependencies

```bash
cd habibi-technology-solutions
npm install
```

### 3. Run Development Server

```bash
ng serve
```

Then open [http://localhost:4200](http://localhost:4200)

### 4. Production Build

```bash
ng build --configuration production
```

Output is written to `dist/habibi-technology-solutions/`

---

## Angular Material Theme

The project uses Angular Material with a custom enterprise theme. The Material
prebuilt theme (`indigo-pink.css`) is used as a base, with extensive SCSS
overrides in `src/styles.scss` to align all Material components with the
Habibi design system.

Key overrides:
- `mat-mdc-card` — squared corners, custom border
- `mat-mdc-tab-group` — full-width tab headers, gold active indicator
- `mat-mdc-button` — squared corners, custom font

---

## Design System

All design tokens are defined as CSS custom properties in `src/styles.scss`:

```scss
:root {
  --hts-ink:       #08090f;   /* Primary dark background */
  --hts-paper:     #f4f1ea;   /* Primary light background */
  --hts-crimson:   #b8001f;   /* Brand accent — primary */
  --hts-cobalt:    #003d7a;   /* Brand accent — secondary */
  --hts-gold:      #c8971e;   /* Brand accent — highlight */
  --hts-teal:      #00695c;   /* Brand accent — trust/compliance */
  --font-display:  'Playfair Display', serif;
  --font-sans:     'Syne', sans-serif;
  --font-mono:     'Space Mono', monospace;
}
```

---

## Key Angular 20 Patterns

### Signals (Stable in v20)
```typescript
// Hero — rotating industry word
wordIndex = signal(0);
visible   = signal(true);

// Metrics — animated counter display
display = signal<string>('0');
```

### New Control Flow Syntax
```html
@for (pillar of pillars; track pillar.title; let i = $index) {
  <mat-card [class]="pillar.accentClass" htsReveal [revealDelay]="i * 120">
    ...
  </mat-card>
}

@if (mobileOpen()) {
  <div class="mobile-menu">...</div>
}
```

### Standalone Components
```typescript
@Component({
  selector: 'hts-pillars',
  standalone: true,                          // No NgModule needed
  imports: [MatCardModule, MatIconModule],   // Direct imports
  changeDetection: ChangeDetectionStrategy.OnPush,
})
```

### Lazy-Loaded Routes
```typescript
export const routes: Routes = [{
  path: '',
  loadComponent: () =>
    import('./features/home/home.component').then(m => m.HomeComponent),
}];
```

### Scroll Reveal Directive (IntersectionObserver)
```typescript
// Apply to any element:
<div htsReveal [revealDelay]="200">...</div>
```

---

## Sections Overview

| # | Section | Key Feature |
|---|---|---|
| 00 | Navbar | Signal-based scroll state, dropdown menus |
| 01 | Hero | Animated grid BG, rotating Signals word, live stats card |
| 02 | Infrastructure Thesis | Sticky editorial layout, quote styling |
| 03 | Pillars | MatCard 3-col grid, hover accent top-border |
| 04 | Case Studies | Alternating layout, outcome metrics |
| 05 | Trust & Governance | Compliance badge grid |
| 06 | Industry Solutions | **MatTabGroup** — 7 full-content vertical tabs |
| 07 | AI Platform | Sovereignty messaging, feature 2×3 grid |
| 08 | IoT Infrastructure | Animated sensor diagram, capability list |
| 09 | Metrics Band | IntersectionObserver animated number counters |
| 10 | Terminal CTA | Full-width dark engagement section |
| 11 | Footer | 4-column grid, social links |

---

## Customisation

### Updating Brand Colors
Edit CSS variables in `src/styles.scss` under `:root { ... }`.

### Adding a New Industry Tab
In `industry-solutions.component.ts`, add a new entry to the `industries` array:
```typescript
{
  id: 'finance',
  icon: 'account_balance',
  name: 'Finance',
  tagline: 'Banking & Capital Markets',
  headline: '...',
  body: '...',
  capabilities: [...],
  metrics: [...],
  accentColor: '#1b5e20',
}
```

### Replacing Placeholder Images
The Hero and Case Study sections reference placeholder gradient backgrounds.
Replace with real images by updating the `background-image` in the respective
component SCSS files.

---

## License

© 2025 Habibi Technology Solutions. All rights reserved.
