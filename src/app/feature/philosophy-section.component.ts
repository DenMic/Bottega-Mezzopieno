import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChildren,
} from '@angular/core';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { AnimationService } from '../animation.service';

type PhilosophyCard = {
  title: 'Sfuso' | 'Locale' | 'Consapevole';
  description: string;
  accent: string;
  icon: 'sfuso' | 'locale' | 'consapevole';
};

@Component({
  selector: 'app-philosophy-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block',
  },
  template: `
    <section class="philosophy" aria-labelledby="philosophy-title">
      <div class="philosophy__intro">
        <p class="philosophy__eyebrow">Valori fondanti</p>
        <h2 id="philosophy-title" class="philosophy__title">Il Concetto Mezzo Pieno</h2>
        <p class="philosophy__description">
          Un modo di progettare che riduce il superfluo, accorcia le distanze e rende
          ogni scelta piu intenzionale, concreta e vivibile ogni giorno.
        </p>
      </div>

      <div class="philosophy__grid">
        @for (card of cards; track card.title) {
          <article
            #cardRef
            class="philosophy-card"
            [style.--card-accent]="card.accent"
            [attr.aria-labelledby]="'card-title-' + $index"
          >
            <div class="philosophy-card__icon" aria-hidden="true">
              @switch (card.icon) {
                @case ('sfuso') {
                  <svg viewBox="0 0 64 64" fill="none">
                    <path d="M20 18H44"></path>
                    <path d="M24 18V28C24 33 27.5 37 32 37C36.5 37 40 33 40 28V18"></path>
                    <path d="M18 46C20.5 40.8 25.6 37 32 37C38.4 37 43.5 40.8 46 46"></path>
                    <path d="M24 46H40"></path>
                  </svg>
                }
                @case ('locale') {
                  <svg viewBox="0 0 64 64" fill="none">
                    <path d="M32 50C32 50 46 40.6 46 29.5C46 21.5 39.8 16 32 16C24.2 16 18 21.5 18 29.5C18 40.6 32 50 32 50Z"></path>
                    <path d="M32 33.5C34.7614 33.5 37 31.2614 37 28.5C37 25.7386 34.7614 23.5 32 23.5C29.2386 23.5 27 25.7386 27 28.5C27 31.2614 29.2386 33.5 32 33.5Z"></path>
                    <path d="M13 48C18.5 43.7 25.1 41.5 32 41.5C38.9 41.5 45.5 43.7 51 48"></path>
                  </svg>
                }
                @case ('consapevole') {
                  <svg viewBox="0 0 64 64" fill="none">
                    <path d="M32 49C42.4934 49 51 40.4934 51 30C51 19.5066 42.4934 11 32 11C21.5066 11 13 19.5066 13 30C13 40.4934 21.5066 49 32 49Z"></path>
                    <path d="M32 19V30L39 35"></path>
                    <path d="M21 53H43"></path>
                  </svg>
                }
              }
            </div>

            <div class="philosophy-card__content">
              <h3 class="philosophy-card__title" [id]="'card-title-' + $index">{{ card.title }}</h3>
              <p class="philosophy-card__text">{{ card.description }}</p>
            </div>
          </article>
        }
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .philosophy {
      width: min(100%, 74rem);
      margin-inline: auto;
      padding: 2.5rem 1rem;
      display: grid;
      gap: 1.5rem;
    }
    .philosophy__intro { max-width: 42rem; display: grid; gap: 0.8rem; }
    .philosophy__eyebrow {
      margin: 0;
      color: #7a9e7e;
      font: 700 0.78rem var(--font-body, 'Montserrat', sans-serif);
      letter-spacing: 0.18em;
      text-transform: uppercase;
    }
    .philosophy__title {
      margin: 0;
      color: #3f3426;
      font-family: var(--font-display, 'Playfair Display', serif);
      font-size: clamp(2.1rem, 4vw, 3.4rem);
      line-height: 1;
    }
    .philosophy__description {
      margin: 0;
      color: rgb(63 52 38 / 0.8);
      font: 500 1rem/1.8 var(--font-body, 'Montserrat', sans-serif);
    }
    .philosophy__grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1rem;
    }
    .philosophy-card {
      --card-accent: #7a9e7e;
      position: relative;
      overflow: hidden;
      display: grid;
      gap: 1rem;
      min-height: 19rem;
      padding: 1.35rem;
      border: 1px solid rgb(255 255 255 / 0.32);
      border-radius: 1.7rem;
      background:
        linear-gradient(160deg, rgb(255 255 255 / 0.34), rgb(255 255 255 / 0.14)),
        linear-gradient(135deg, rgb(245 240 232 / 0.7), rgb(245 240 232 / 0.28));
      box-shadow: 0 18px 42px rgb(74 62 38 / 0.08);
      backdrop-filter: blur(16px) saturate(145%);
      -webkit-backdrop-filter: blur(16px) saturate(145%);
    }
    .philosophy-card::after {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at top right, color-mix(in srgb, var(--card-accent) 24%, white), transparent 42%);
      opacity: 0.9;
      pointer-events: none;
    }
    .philosophy-card__icon,
    .philosophy-card__content { position: relative; z-index: 1; }
    .philosophy-card__icon {
      display: inline-grid;
      place-items: center;
      width: 4rem;
      aspect-ratio: 1;
      border-radius: 1.25rem;
      color: var(--card-accent);
      background: rgb(255 255 255 / 0.52);
      box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.6);
    }
    .philosophy-card__icon svg {
      width: 2rem;
      height: 2rem;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .philosophy-card__content { display: grid; gap: 0.7rem; align-content: start; }
    .philosophy-card__title {
      margin: 0;
      color: #3f3426;
      font-family: var(--font-display, 'Playfair Display', serif);
      font-size: 1.65rem;
      line-height: 1.05;
    }
    .philosophy-card__text {
      margin: 0;
      color: rgb(63 52 38 / 0.82);
      font: 500 0.98rem/1.75 var(--font-body, 'Montserrat', sans-serif);
    }
    @media (max-width: 960px) {
      .philosophy__grid { grid-template-columns: 1fr; }
      .philosophy-card { min-height: auto; }
    }
    @media (max-width: 640px) {
      .philosophy { padding-inline: 0.75rem; }
    }
  `,
})
export class PhilosophySectionComponent {
  private readonly animationService = inject(AnimationService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cardRefs = viewChildren<ElementRef<HTMLElement>>('cardRef');

  protected readonly cards: PhilosophyCard[] = [
    {
      title: 'Sfuso',
      accent: '#d4a017',
      icon: 'sfuso',
      description:
        'Ridurre il superfluo, valorizzare la materia e lasciare che ogni oggetto abbia una presenza misurata, utile e durevole.',
    },
    {
      title: 'Locale',
      accent: '#7a9e7e',
      icon: 'locale',
      description:
        'Accorciare le distanze, scegliere filiere vicine e custodire relazioni concrete con artigiani, botteghe e territori.',
    },
    {
      title: 'Consapevole',
      accent: '#b5560a',
      icon: 'consapevole',
      description:
        'Progettare con intenzione, perche ogni acquisto porti qualita quotidiana, ritmo piu lento e una bellezza che resta.',
    },
  ];

  constructor() {
    afterNextRender(() => {
      const cards = this.cardRefs().map((cardRef) => cardRef.nativeElement);
      const triggers = this.animationService.revealOnScroll(cards, {
        from: { autoAlpha: 0, y: 56, scale: 0.96 },
        to: { autoAlpha: 1, y: 0, scale: 1 },
        duration: 0.95,
        ease: 'power3.out',
        start: 'top 84%',
        once: true,
      });

      this.destroyRef.onDestroy(() => {
        this.animationService.killAll(triggers);
      });
    });
  }
}