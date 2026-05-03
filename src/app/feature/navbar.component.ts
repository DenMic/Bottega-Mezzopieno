import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faSeedling } from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';
import { gsap } from 'gsap';

import { AnimationService } from '../animation.service';

type NavItem = {
  label: string;
  href: string;
  fragment?: string;
};

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, FaIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'navbar-shell',
    '(window:scroll)': 'onWindowScroll()'
  },
  template: `
    <header class="navbar" [class.navbar--compact]="isCompact()">
      <div class="navbar__inner">
        <a #brandRef class="navbar__brand" routerLink="/" aria-label="Bottega Mezzo Pieno home">
          <fa-icon class="navbar__logo" [icon]="brandIcon" aria-hidden="true" />
          <span class="navbar__wordmark">
            <strong>Bottega</strong>
            <span class="mt-1">Mezzo Pieno</span>
          </span>
        </a>

        <nav class="navbar__nav" aria-label="Primary navigation">
          @for (item of navItems; track item.label) {
            <a class="navbar__link" [routerLink]="item.href" [fragment]="item.fragment">{{ item.label }}</a>
          }
        </nav>
      </div>
    </header>
  `,
  styles: `
    :host {
      position: fixed;
      inset: 0 0 auto 0;
      z-index: 30;
      display: block;
      padding: 1rem 1rem 0;
      pointer-events: none;
    }

    .navbar {
      pointer-events: auto;
      margin-inline: auto;
      width: min(100%, 74rem);
      border: 1px solid rgb(245 240 232 / 0.42);
      border-radius: 1.6rem;
      background:
        linear-gradient(135deg, rgb(248 243 236 / 0.88), rgb(245 240 232 / 0.7)),
        linear-gradient(90deg, rgb(212 160 23 / 0.08), rgb(122 158 126 / 0.08));
      box-shadow:
        0 20px 48px rgb(18 19 16 / 0.18),
        0 0 0 1px rgb(255 255 255 / 0.1),
        inset 0 1px 0 rgb(255 255 255 / 0.32);
      backdrop-filter: blur(20px) saturate(160%);
      -webkit-backdrop-filter: blur(20px) saturate(160%);
      transition:
        background-color 220ms ease,
        box-shadow 220ms ease,
        border-color 220ms ease,
        transform 220ms ease;
    }

    .navbar::before {
      content: '';
      position: absolute;
      inset: -1px;
      border-radius: inherit;
      background: linear-gradient(180deg, rgb(255 255 255 / 0.28), rgb(255 255 255 / 0));
      opacity: 0.9;
      pointer-events: none;
      mask:
        linear-gradient(#fff 0 0) content-box,
        linear-gradient(#fff 0 0);
      mask-composite: exclude;
      padding: 1px;
    }

    .navbar--compact {
      border-color: rgb(181 86 10 / 0.18);
      background: linear-gradient(135deg, rgb(245 240 232 / 0.96), rgb(245 240 232 / 0.88));
      box-shadow: 0 14px 34px rgb(74 62 38 / 0.12);
    }

    .navbar__inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding: 1rem 1.25rem;
      transition: padding 220ms ease;
    }

    .navbar--compact .navbar__inner {
      padding: 0.72rem 1.05rem;
    }

    .navbar__brand {
      display: inline-flex;
      align-items: center;
      gap: 0.9rem;
      color: #3f3426;
      text-decoration: none;
    }

    .navbar__logo {
      flex: none;
      color: #7a9e7e;
      font-size: 2rem;
    }

    .navbar__wordmark {
      display: grid;
      gap: 0.1rem;
      line-height: 1;
    }

    .navbar__wordmark strong {
      font-family: var(--font-display, 'Playfair Display', serif);
      font-size: 1.05rem;
      font-weight: 700;
      letter-spacing: 0.02em;
    }

    .navbar__wordmark span {
      color: rgb(63 52 38 / 0.76);
      font-family: var(--font-body, 'Montserrat', sans-serif);
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-transform: uppercase;
    }

    .navbar__nav {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: flex-end;
      gap: 0.4rem;
    }

    .navbar__link {
      position: relative;
      display: inline-flex;
      align-items: center;
      min-height: 2.75rem;
      padding: 0 0.95rem;
      border-radius: 999px;
      color: #4a3d2b;
      font-family: var(--font-body, 'Montserrat', sans-serif);
      font-size: 0.9rem;
      font-weight: 600;
      letter-spacing: 0.02em;
      text-decoration: none;
      transition:
        background-color 180ms ease,
        color 180ms ease,
        transform 180ms ease;
    }

    .navbar__link:hover,
    .navbar__link:focus-visible {
      color: #b5560a;
      background: rgb(181 86 10 / 0.08);
      outline: none;
      transform: translateY(-1px);
    }

    .navbar__link::after {
      content: '';
      position: absolute;
      inset: auto 0.95rem 0.45rem;
      height: 2px;
      border-radius: 999px;
      background: linear-gradient(90deg, #b5560a, #d4a017);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 180ms ease;
    }

    .navbar__link:hover::after,
    .navbar__link:focus-visible::after {
      transform: scaleX(1);
    }

    @media (max-width: 760px) {
      :host {
        padding-inline: 0.75rem;
      }

      .navbar__inner {
        flex-direction: column;
        align-items: stretch;
      }

      .navbar__brand,
      .navbar__nav {
        justify-content: center;
      }

      .navbar__nav {
        gap: 0.25rem;
      }

      .navbar__link {
        min-height: 2.5rem;
        font-size: 0.85rem;
      }
    }
  `,
})
export class NavbarComponent {
  private readonly animationService = inject(AnimationService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly brandRef = viewChild.required<ElementRef<HTMLElement>>('brandRef');
  private readonly scrollThreshold = 36;
  private readonly logoAnimation = signal<gsap.core.Timeline | null>(null);

  protected readonly brandIcon = faSeedling;
  protected readonly isCompact = signal(false);
  protected readonly navItems: NavItem[] = [
    { label: 'Home', href: '/' },
    { label: 'Contatti', href: '/contatti' },
  ];
  protected readonly navbarState = computed(() =>
    this.isCompact() ? 'navbar--compact' : 'navbar--default',
  );

  constructor() {
    afterNextRender(() => {
      const brandElements = this.brandRef().nativeElement.querySelectorAll<HTMLElement>(
        '.navbar__logo, .navbar__wordmark > *',
      );

      this.logoAnimation.set(
        this.animationService.staggerIn(brandElements, {
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          from: { autoAlpha: 0, y: 12, scale: 0.94 },
          to: { autoAlpha: 1, y: 0, scale: 1 },
        }),
      );

      this.destroyRef.onDestroy(() => {
        this.animationService.kill(this.logoAnimation());
      });
    });
  }

  protected onWindowScroll(): void {
    this.isCompact.set(globalThis.scrollY > this.scrollThreshold);
  }
}