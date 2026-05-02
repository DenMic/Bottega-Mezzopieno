import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { gsap } from 'gsap';

import { AnimationService } from '../animation.service';

@Component({
  selector: 'app-hero-section',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero__media" style="view-transition-name: hero-media;">
        <video
          #videoRef
          class="hero__video"
          autoplay
          muted
          loop
          playsinline
          preload="metadata"
          poster="/presentation/hero-poster.webp"
          (loadedmetadata)="onVideoReady()"
        >
          <source
            src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
            type="video/mp4"
          />
        </video>
        <div class="hero__overlay" aria-hidden="true"></div>
      </div>

      <div class="hero__content">
        <p class="hero__eyebrow">Bottega Mezzo Pieno</p>

        <h1 id="hero-title" class="hero__title" style="view-transition-name: hero-title;">
          @for (word of headlineWords; track $index) {
            <span #wordRef class="hero__word">{{ word }}</span>
          }
        </h1>

        <p class="hero__description">
          Atmosfere lente, materie calde e oggetti pensati per dare respiro agli spazi
          quotidiani con una bellezza sincera.
        </p>

        <a
          class="hero__cta"
          routerLink="/prodotti"
          style="view-transition-name: hero-cta;"
          aria-label="Scopri i prodotti di Bottega Mezzo Pieno"
        >
          <span>Scopri i prodotti</span>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12H19"></path>
            <path d="M12 5L19 12L12 19"></path>
          </svg>
        </a>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }

    .hero {
      position: relative;
      display: grid;
      align-items: end;
      min-height: min(88vh, 52rem);
      padding: clamp(5.5rem, 10vw, 7rem) 1rem 1.5rem;
    }

    .hero__media,
    .hero__overlay {
      position: absolute;
      inset: 0;
      border-radius: 0 0 2.2rem 2.2rem;
    }

    .hero__media {
      overflow: hidden;
      background: linear-gradient(180deg, rgb(122 158 126 / 0.28), rgb(245 240 232 / 0.52));
      isolation: isolate;
    }

    .hero__video {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transform: scale(1.05);
      filter: saturate(0.78) sepia(0.12) brightness(0.72);
    }

    .hero__overlay {
      background:
        linear-gradient(180deg, rgb(30 36 31 / 0.16), rgb(34 31 25 / 0.6) 78%),
        radial-gradient(circle at 20% 15%, rgb(212 160 23 / 0.18), transparent 30%),
        linear-gradient(110deg, rgb(122 158 126 / 0.22), transparent 45%);
      z-index: 1;
    }

    .hero__content {
      position: relative;
      z-index: 2;
      width: min(100%, 74rem);
      margin-inline: auto;
      padding: clamp(1.4rem, 3vw, 2rem);
      border: 1px solid rgb(255 255 255 / 0.18);
      border-radius: 2rem;
      background: linear-gradient(135deg, rgb(245 240 232 / 0.12), rgb(245 240 232 / 0.06));
      box-shadow: 0 24px 56px rgb(18 19 16 / 0.16);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
    }

    .hero__eyebrow {
      margin: 0 0 0.9rem;
      color: #f5f0e8;
      font-family: var(--font-body, 'Montserrat', sans-serif);
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-transform: uppercase;
    }

    .hero__title {
      display: flex;
      flex-wrap: wrap;
      gap: 0.22em;
      margin: 0;
      max-width: 12ch;
      color: #fff8ee;
      font-family: var(--font-display, 'Playfair Display', serif);
      font-size: clamp(2.6rem, 7vw, 5.8rem);
      font-weight: 700;
      line-height: 0.96;
      text-wrap: balance;
    }

    .hero__word {
      display: inline-block;
      transform-origin: 50% 100%;
      will-change: transform, opacity;
    }

    .hero__description {
      margin: 1rem 0 0;
      max-width: 42rem;
      color: rgb(255 248 238 / 0.82);
      font-family: var(--font-body, 'Montserrat', sans-serif);
      font-size: clamp(1rem, 1.8vw, 1.08rem);
      line-height: 1.8;
    }

    .hero__cta {
      display: inline-flex;
      align-items: center;
      gap: 0.7rem;
      width: fit-content;
      margin-top: 1.5rem;
      padding: 0.95rem 1.35rem;
      border-radius: 999px;
      color: #fff9f1;
      background: linear-gradient(135deg, #b5560a, #d4a017);
      box-shadow: 0 16px 30px rgb(181 86 10 / 0.24);
      font-family: var(--font-body, 'Montserrat', sans-serif);
      font-size: 0.96rem;
      font-weight: 700;
      letter-spacing: 0.02em;
      text-decoration: none;
      transition:
        transform 180ms ease,
        box-shadow 180ms ease,
        filter 180ms ease,
        gap 180ms ease;
    }

    .hero__cta:hover,
    .hero__cta:focus-visible {
      gap: 0.9rem;
      outline: none;
      filter: saturate(1.06);
      transform: translateY(-2px);
      box-shadow: 0 18px 36px rgb(181 86 10 / 0.32);
    }

    .hero__cta svg {
      width: 1rem;
      height: 1rem;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      transition: transform 180ms ease;
    }

    .hero__cta:hover svg,
    .hero__cta:focus-visible svg {
      transform: translateX(2px);
    }

    @media (max-width: 720px) {
      .hero {
        min-height: 44rem;
        padding-top: 6rem;
      }

      .hero__media,
      .hero__overlay {
        border-radius: 0 0 1.6rem 1.6rem;
      }

      .hero__content {
        border-radius: 1.5rem;
      }
    }
  `,
})
export class HeroSectionComponent {
  private readonly animationService = inject(AnimationService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly wordRefs = viewChildren<ElementRef<HTMLElement>>('wordRef');
  private readonly videoRef = viewChild.required<ElementRef<HTMLVideoElement>>('videoRef');
  private readonly titleAnimation = signal<gsap.core.Timeline | null>(null);

  protected readonly headlineWords = ['Arredi', 'caldi', 'per', 'giorni', 'piu', 'luminosi'];

  constructor() {
    afterNextRender(() => {
      const words = this.wordRefs().map((wordRef) => wordRef.nativeElement);
      this.titleAnimation.set(
        this.animationService.staggerIn(words, {
          from: { autoAlpha: 0, yPercent: 120, rotateX: -70 },
          to: { autoAlpha: 1, yPercent: 0, rotateX: 0 },
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
        }),
      );

      this.onVideoReady();

      this.destroyRef.onDestroy(() => {
        this.animationService.kill(this.titleAnimation());
      });
    });
  }

  protected onVideoReady(): void {
    const video = this.videoRef().nativeElement;
    video.playbackRate = 0.72;
    void video.play().catch(() => undefined);
  }
}