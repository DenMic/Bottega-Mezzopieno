import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
  viewChildren,
} from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faCreditCard, faDroplet, faRecycle, faScaleBalanced } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';

import { AnimationService } from '../animation.service';

type GuideStep = {
  title: string;
  description: string;
  accent: string;
  icon: IconDefinition;
};

@Component({
  selector: 'app-guide-page',
  imports: [FaIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block',
  },
  template: `
    <section id="guida-sfuso" class="guide-page" aria-labelledby="guide-title">
      <section class="guide-hero">
        <p class="guide-hero__eyebrow">Guida pratica</p>
        <h1 id="guide-title" class="guide-hero__title">Guida allo Sfuso</h1>
        <p class="guide-hero__description">
          Una piccola infografica animata per accompagnare il gesto dello sfuso in quattro
          passaggi semplici, chiari e ripetibili.
        </p>
      </section>

      <section #infographicRef class="guide-infographic" aria-label="Infografica in quattro step">
        @for (step of steps; track step.title) {
          <article
            #stepRef
            class="guide-step"
            [style.--step-accent]="step.accent"
            [attr.aria-labelledby]="'guide-step-title-' + $index"
          >
            <div class="guide-step__icon" aria-hidden="true">
              <fa-icon [icon]="step.icon" />
            </div>

            <div class="guide-step__body">
              <p class="guide-step__index">0{{ $index + 1 }}</p>
              <h2 class="guide-step__title" [id]="'guide-step-title-' + $index">{{ step.title }}</h2>
              <p class="guide-step__text">{{ step.description }}</p>
            </div>

            @if ($index < steps.length - 1) {
              <svg #arrowRef class="guide-step__arrow" viewBox="0 0 220 48" fill="none" aria-hidden="true">
                <path d="M6 24H188"></path>
                <path d="M166 8L214 24L166 40"></path>
              </svg>
            }
          </article>
        }
      </section>
    </section>
  `,
  styles: `
    :host { display: block; }
    .guide-page {
      width: min(100%, 74rem);
      margin-inline: auto;
      padding: 2.5rem 1rem;
      display: grid;
      gap: 2rem;
    }
    .guide-hero {
      max-width: 44rem;
      display: grid;
      gap: 0.85rem;
    }
    .guide-hero__eyebrow {
      margin: 0;
      color: #7a9e7e;
      font: 700 0.78rem var(--font-body, 'Montserrat', sans-serif);
      letter-spacing: 0.18em;
      text-transform: uppercase;
    }
    .guide-hero__title {
      margin: 0;
      color: #3f3426;
      font-family: var(--font-display, 'Playfair Display', serif);
      font-size: clamp(2.6rem, 5vw, 4.4rem);
      line-height: 0.95;
    }
    .guide-hero__description {
      margin: 0;
      color: rgb(63 52 38 / 0.8);
      font: 500 1rem/1.8 var(--font-body, 'Montserrat', sans-serif);
    }
    .guide-infographic {
      display: grid;
      gap: 1rem;
    }
    .guide-step {
      --step-accent: #7a9e7e;
      position: relative;
      display: grid;
      grid-template-columns: auto 1fr auto;
      gap: 1rem;
      align-items: center;
      padding: 1.25rem;
      border: 1px solid rgb(255 255 255 / 0.32);
      border-radius: 1.8rem;
      background:
        linear-gradient(160deg, rgb(255 255 255 / 0.34), rgb(255 255 255 / 0.14)),
        linear-gradient(135deg, rgb(245 240 232 / 0.72), rgb(245 240 232 / 0.3));
      box-shadow: 0 18px 42px rgb(74 62 38 / 0.08);
      backdrop-filter: blur(18px) saturate(145%);
      -webkit-backdrop-filter: blur(18px) saturate(145%);
    }
    .guide-step__icon {
      display: grid;
      place-items: center;
      width: 5rem;
      aspect-ratio: 1;
      border-radius: 1.5rem;
      color: var(--step-accent);
      background: rgb(255 255 255 / 0.52);
      box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.58);
    }
    .guide-step__icon fa-icon {
      font-size: 2rem;
    }
    .guide-step__body {
      display: grid;
      gap: 0.35rem;
      align-content: center;
    }
    .guide-step__index {
      margin: 0;
      color: color-mix(in srgb, var(--step-accent) 82%, #5d4a2b);
      font: 700 0.78rem var(--font-body, 'Montserrat', sans-serif);
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }
    .guide-step__title {
      margin: 0;
      color: #3f3426;
      font-family: var(--font-display, 'Playfair Display', serif);
      font-size: clamp(1.6rem, 2.5vw, 2.1rem);
      line-height: 1.05;
    }
    .guide-step__text {
      margin: 0;
      color: rgb(63 52 38 / 0.8);
      font: 500 0.98rem/1.75 var(--font-body, 'Montserrat', sans-serif);
      max-width: 38rem;
    }
    .guide-step__arrow {
      width: 11rem;
      height: auto;
      color: color-mix(in srgb, var(--step-accent) 78%, #d4a017);
      flex: none;
    }
    .guide-step__arrow path {
      stroke: currentColor;
      stroke-width: 2.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    @media (max-width: 900px) {
      .guide-step {
        grid-template-columns: auto 1fr;
      }
      .guide-step__arrow {
        grid-column: 1 / -1;
        width: min(100%, 10rem);
        justify-self: center;
        transform: rotate(90deg);
      }
    }
    @media (max-width: 640px) {
      .guide-page { padding: 2.25rem 0.75rem; }
      .guide-step { grid-template-columns: 1fr; }
      .guide-step__icon { width: 4.25rem; }
    }
  `,
})
export class GuidePageComponent {
  private readonly animationService = inject(AnimationService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly infographicRef = viewChild.required<ElementRef<HTMLElement>>('infographicRef');
  private readonly stepRefs = viewChildren<ElementRef<HTMLElement>>('stepRef');
  private readonly arrowRefs = viewChildren<ElementRef<SVGSVGElement>>('arrowRef');

  protected readonly steps: GuideStep[] = [
    {
      title: 'Porta il contenitore',
      description: 'Scegli un barattolo o un flacone pulito e riutilizzabile: e il primo gesto che riduce il monouso.',
      accent: '#7a9e7e',
      icon: faRecycle,
    },
    {
      title: 'Pesa',
      description: 'Passa dalla bilancia per registrare il peso iniziale, cosi pagherai solo il contenuto che scegli.',
      accent: '#d4a017',
      icon: faScaleBalanced,
    },
    {
      title: 'Riempi',
      description: 'Dosare e semplice: prendi solo la quantita che ti serve, senza eccessi e senza sprechi di packaging.',
      accent: '#7a9e7e',
      icon: faDroplet,
    },
    {
      title: 'Paga',
      description: 'Arrivi in cassa con un acquisto piu essenziale, tracciabile e allineato a un consumo piu consapevole.',
      accent: '#b5560a',
      icon: faCreditCard,
    },
  ];

  constructor() {
    afterNextRender(() => {
      const scope = this.infographicRef().nativeElement;
      const steps = this.stepRefs().map((stepRef) => stepRef.nativeElement);
      const arrows = this.arrowRefs().map((arrowRef) => arrowRef.nativeElement);
      const stepTriggers = this.animationService.revealOnScroll(steps, {
        from: { autoAlpha: 0, y: 48, scale: 0.97 },
        to: { autoAlpha: 1, y: 0, scale: 1 },
        duration: 0.9,
        ease: 'power3.out',
        start: 'top 82%',
        once: true,
      });
      const context = this.animationService.createContext(scope, () => {
        arrows.forEach((arrow, index) => {
          const paths = arrow.querySelectorAll<SVGPathElement>('path');
          paths.forEach((path) => {
            const length = path.getTotalLength();
            gsap.set(path, {
              strokeDasharray: length,
              strokeDashoffset: length,
            });
            gsap.to(path, {
              strokeDashoffset: 0,
              duration: 0.75,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: steps[index + 1] ?? steps[index],
                start: 'top 85%',
                once: true,
              },
            });
          });
        });
      });

      this.destroyRef.onDestroy(() => {
        this.animationService.killAll(stepTriggers);
        context?.revert();
      });
    });
  }
}