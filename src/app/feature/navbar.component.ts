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
import { RouterLink } from '@angular/router';
import { gsap } from 'gsap';

import { AnimationService } from '../animation.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'navbar-shell',
    '(window:scroll)': 'onWindowScroll()'
  },
  template: `
    <header class="navbar" [class.navbar--compact]="isCompact()">
      <div class="navbar__inner">
        <a class="navbar__brand" routerLink="/" aria-label="Bottega Mezzo Pieno home">
          <svg
            #logoRef
            class="navbar__logo"
            viewBox="0 0 220 58"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M20 40C28 23 37 14 50 14C64 14 72 22 72 31C72 40 65 46 54 46H29" />
            <path d="M89 18V44" />
            <path d="M89 18H109C118 18 124 23 124 31C124 39 118 44 109 44H89" />
            <path d="M139 44V18L158 37L176 18V44" />
            <path d="M191 18V44" />
            <path d="M14 51H204" class="navbar__logo-accent" />
          </svg>
          <span class="navbar__wordmark">
            <strong>Bottega</strong>
            <span>Mezzo Pieno</span>
          </span>
        </a>

        <nav class="navbar__nav" aria-label="Primary navigation">
          @for (item of navItems; track item.label) {
            <a class="navbar__link" [routerLink]="item.href">{{ item.label }}</a>
          }
        </nav>
      </div>
    </header>
  `,
  styles: `
    :host {
      position: sticky;
      top: 0;
      z-index: 30;
      display: block;
      padding: 1rem 1rem 0;
      pointer-events: none;
    }

    .navbar {
      pointer-events: auto;
      margin-inline: auto;
      width: min(100%, 74rem);
      border: 1px solid rgb(255 255 255 / 0.25);
      border-radius: 1.6rem;
      background: linear-gradient(135deg, rgb(245 240 232 / 0.68), rgb(245 240 232 / 0.34));
      box-shadow: 0 18px 45px rgb(74 62 38 / 0.08);
      backdrop-filter: blur(18px) saturate(150%);
      -webkit-backdrop-filter: blur(18px) saturate(150%);
      transition:
        background-color 220ms ease,
        box-shadow 220ms ease,
        border-color 220ms ease,
        transform 220ms ease;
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
      width: 3.6rem;
      height: auto;
      flex: none;
    }

    .navbar__logo path {
      stroke: #7a9e7e;
      stroke-width: 4;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .navbar__logo-accent {
      stroke: #d4a017;
      stroke-width: 3;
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
  private readonly logoRef = viewChild.required<ElementRef<SVGSVGElement>>('logoRef');
  private readonly scrollThreshold = 36;
  private readonly logoAnimation = signal<gsap.core.Timeline | null>(null);

  protected readonly isCompact = signal(false);
  protected readonly navItems = [
    { label: 'Bottega', href: '/' },
    { label: 'Collezione', href: '/' },
    { label: 'Materiali', href: '/' },
    { label: 'Contatti', href: '/' },
  ];
  protected readonly navbarState = computed(() =>
    this.isCompact() ? 'navbar--compact' : 'navbar--default',
  );

  constructor() {
    afterNextRender(() => {
      const logoElement = this.logoRef().nativeElement;
      const paths = logoElement.querySelectorAll<SVGPathElement>('path');

      this.logoAnimation.set(
        this.animationService.drawSvg(paths, {
          duration: 1.05,
          stagger: 0.08,
          ease: 'power2.out',
          from: { autoAlpha: 1 },
          to: { autoAlpha: 1 },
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