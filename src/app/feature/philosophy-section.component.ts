import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChildren,
} from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faClock, faLeaf, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { AnimationService } from '../animation.service';

type PhilosophyCard = {
  title: 'Sfuso' | 'Locale' | 'Consapevole';
  description: string;
  accent: string;
  icon: IconDefinition;
};

@Component({
  selector: 'app-philosophy-section',
  imports: [FaIconComponent],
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
              <fa-icon [icon]="card.icon" />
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
    .philosophy-card__icon fa-icon {
      font-size: 1.85rem;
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
      icon: faLeaf,
      description:
        'Ridurre il superfluo, valorizzare la materia e lasciare che ogni oggetto abbia una presenza misurata, utile e durevole.',
    },
    {
      title: 'Locale',
      accent: '#7a9e7e',
      icon: faLocationDot,
      description:
        'Accorciare le distanze, scegliere filiere vicine e custodire relazioni concrete con artigiani, botteghe e territori.',
    },
    {
      title: 'Consapevole',
      accent: '#b5560a',
      icon: faClock,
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