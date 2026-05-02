import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type BrandAccentColor =
  | 'beige-canapa'
  | 'verde-salvia'
  | 'marrone-terra-cotta'
  | 'giallo-ocra';

const BRAND_PALETTE: Record<BrandAccentColor, string> = {
  'beige-canapa': '#f5f0e8',
  'verde-salvia': '#7a9e7e',
  'marrone-terra-cotta': '#b5560a',
  'giallo-ocra': '#d4a017',
};

@Component({
  selector: 'app-glass-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block',
  },
  template: `
    <article
      class="glass-card"
      [style.--glass-accent]="accentHex()"
      [attr.data-accent-color]="accentColor()"
      [attr.aria-label]="title()"
    >
      <div class="glass-card__glow" aria-hidden="true"></div>
      <div class="glass-card__content">
        <p class="glass-card__eyebrow">Bottega Mezzo Pieno</p>
        <h2 class="glass-card__title">{{ title() }}</h2>
        <p class="glass-card__description">{{ description() }}</p>
      </div>
    </article>
  `,
  styles: `
    :host {
      display: block;
    }

    .glass-card {
      --glass-accent: #7a9e7e;
      position: relative;
      overflow: hidden;
      border: 1px solid rgb(255 255 255 / 0.3);
      border-radius: 1.75rem;
      padding: 1.5rem;
      background:
        linear-gradient(160deg, rgb(255 255 255 / 0.28), rgb(255 255 255 / 0.12)),
        linear-gradient(135deg, rgb(245 240 232 / 0.58), rgb(245 240 232 / 0.18));
      box-shadow:
        0 18px 40px rgb(74 62 38 / 0.1),
        inset 0 1px 0 rgb(255 255 255 / 0.35);
      backdrop-filter: blur(18px) saturate(160%);
      -webkit-backdrop-filter: blur(18px) saturate(160%);
      isolation: isolate;
    }

    .glass-card::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      padding: 1px;
      background: linear-gradient(
        145deg,
        rgb(255 255 255 / 0.42),
        color-mix(in srgb, var(--glass-accent) 48%, transparent)
      );
      mask:
        linear-gradient(#fff 0 0) content-box,
        linear-gradient(#fff 0 0);
      mask-composite: exclude;
      pointer-events: none;
      opacity: 0.9;
    }

    .glass-card__glow {
      position: absolute;
      inset: auto -15% -35% auto;
      width: 11rem;
      aspect-ratio: 1;
      border-radius: 999px;
      background: radial-gradient(
        circle,
        color-mix(in srgb, var(--glass-accent) 45%, white) 0%,
        rgb(255 255 255 / 0) 72%
      );
      opacity: 0.7;
      pointer-events: none;
      transform: translate3d(0, 0, 0);
    }

    .glass-card__content {
      position: relative;
      display: grid;
      gap: 0.85rem;
      z-index: 1;
    }

    .glass-card__eyebrow {
      margin: 0;
      color: color-mix(in srgb, var(--glass-accent) 78%, #5d4a2b);
      font-family: var(--font-body, 'Montserrat', sans-serif);
      font-size: 0.77rem;
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }

    .glass-card__title {
      margin: 0;
      color: #3f3426;
      font-family: var(--font-display, 'Playfair Display', serif);
      font-size: clamp(1.5rem, 2vw, 2rem);
      line-height: 1.05;
      text-wrap: balance;
    }

    .glass-card__description {
      margin: 0;
      max-width: 38ch;
      color: rgb(52 47 40 / 0.82);
      font-family: var(--font-body, 'Montserrat', sans-serif);
      font-size: 0.98rem;
      line-height: 1.7;
      text-wrap: pretty;
    }

    @media (max-width: 640px) {
      .glass-card {
        padding: 1.25rem;
        border-radius: 1.4rem;
      }
    }
  `,
})
export class GlassCardComponent {
  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly accentColor = input<BrandAccentColor>('verde-salvia');

  protected readonly accentHex = computed(() => BRAND_PALETTE[this.accentColor()]);
}