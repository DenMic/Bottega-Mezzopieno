import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

type ProductSlide = {
  name: string;
  category: string;
  image: string;
  accent: string;
  width: number;
  height: number;
};

@Component({
  selector: 'app-products-slider',
  imports: [NgOptimizedImage, FaIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block',
  },
  template: `
    <section class="products-slider" aria-labelledby="products-slider-title">
      <div class="products-slider__header">
        <div class="products-slider__copy">
          <p class="products-slider__eyebrow">Prodotti top</p>
          <h2 id="products-slider-title" class="products-slider__title">Selezione da scoprire con calma</h2>
          <p class="products-slider__description">
            Una vetrina orizzontale di referenze essenziali, con immagini ottimizzate, movimento
            parallax delicato e interazioni leggere che invitano ad approfondire.
          </p>
        </div>

        <div class="products-slider__controls" aria-label="Navigazione slider prodotti">
          <button class="products-slider__arrow" type="button" (click)="goPrevious()" aria-label="Prodotto precedente">
            <fa-icon [icon]="previousIcon" aria-hidden="true" />
          </button>
          <button class="products-slider__arrow" type="button" (click)="goNext()" aria-label="Prodotto successivo">
            <fa-icon [icon]="nextIcon" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        class="products-slider__viewport"
        (touchstart)="onTouchStart($any($event).touches[0].clientX)"
        (touchend)="onTouchEnd($any($event).changedTouches[0].clientX)"
      >
        <div class="products-slider__track" [style.transform]="trackTransform()">
          @for (product of products; track product.name) {
            <article
              class="product-slide"
              [class.product-slide--active]="$index === activeIndex()"
              [style.--product-accent]="product.accent"
            >
              <div class="product-slide__media">
                <img
                  [ngSrc]="product.image"
                  [width]="product.width"
                  [height]="product.height"
                  [priority]="$index === activeIndex()"
                  [alt]="product.name"
                  class="product-slide__image"
                  [style.transform]="imageTransform($index)"
                />
                <div class="product-slide__overlay">
                  <span>Scopri di piu</span>
                </div>
              </div>

              <div class="product-slide__body">
                <p class="product-slide__category">{{ product.category }}</p>
                <h3 class="product-slide__name">{{ product.name }}</h3>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }

    .products-slider {
      width: min(100%, 74rem);
      margin-inline: auto;
      padding: 2.5rem 1rem;
      display: grid;
      gap: 1.4rem;
    }

    .products-slider__header {
      display: flex;
      align-items: end;
      justify-content: space-between;
      gap: 1rem;
    }

    .products-slider__copy {
      max-width: 42rem;
      display: grid;
      gap: 0.8rem;
    }

    .products-slider__eyebrow {
      margin: 0;
      color: #7a9e7e;
      font: 700 0.78rem var(--font-body, 'Montserrat', sans-serif);
      letter-spacing: 0.18em;
      text-transform: uppercase;
    }

    .products-slider__title {
      margin: 0;
      color: #3f3426;
      font-family: var(--font-display, 'Playfair Display', serif);
      font-size: clamp(2rem, 4vw, 3.25rem);
      line-height: 1;
    }

    .products-slider__description {
      margin: 0;
      color: rgb(63 52 38 / 0.8);
      font: 500 1rem/1.8 var(--font-body, 'Montserrat', sans-serif);
    }

    .products-slider__controls {
      display: flex;
      gap: 0.6rem;
      flex: none;
    }

    .products-slider__arrow {
      display: inline-grid;
      place-items: center;
      width: 3rem;
      aspect-ratio: 1;
      border: 1px solid rgb(181 86 10 / 0.16);
      border-radius: 999px;
      color: #4a3d2b;
      background: rgb(255 255 255 / 0.62);
      box-shadow: 0 10px 24px rgb(74 62 38 / 0.07);
      cursor: pointer;
      transition: transform 180ms ease, color 180ms ease, background-color 180ms ease;
    }

    .products-slider__arrow:hover,
    .products-slider__arrow:focus-visible {
      color: #b5560a;
      background: rgb(212 160 23 / 0.12);
      outline: none;
      transform: translateY(-1px);
    }

    .products-slider__arrow fa-icon {
      font-size: 0.95rem;
    }

    .products-slider__viewport {
      overflow: hidden;
      cursor: grab;
    }

    .products-slider__track {
      display: flex;
      gap: 1rem;
      transition: transform 360ms cubic-bezier(0.22, 1, 0.36, 1);
      will-change: transform;
    }

    .product-slide {
      --product-accent: #7a9e7e;
      position: relative;
      flex: 0 0 100%;
      min-width: 0;
      padding: 1rem;
      border: 1px solid rgb(255 255 255 / 0.32);
      border-radius: 1.8rem;
      background:
        linear-gradient(160deg, rgb(255 255 255 / 0.34), rgb(255 255 255 / 0.14)),
        linear-gradient(135deg, rgb(245 240 232 / 0.72), rgb(245 240 232 / 0.32));
      box-shadow: 0 18px 42px rgb(74 62 38 / 0.08);
      backdrop-filter: blur(18px) saturate(150%);
      -webkit-backdrop-filter: blur(18px) saturate(150%);
      transition: transform 240ms ease, box-shadow 240ms ease;
    }

    .product-slide:hover {
      transform: translateY(-4px) scale(1.01);
      box-shadow: 0 22px 48px rgb(74 62 38 / 0.12);
    }

    .product-slide--active {
      border-color: color-mix(in srgb, var(--product-accent) 28%, white);
    }

    .product-slide__media {
      position: relative;
      overflow: hidden;
      width: min(100%, 18.5rem);
      margin-inline: auto;
      border-radius: 1.3rem;
      aspect-ratio: 4 / 5;
      background: linear-gradient(135deg, rgb(122 158 126 / 0.22), rgb(245 240 232 / 0.1));
    }

    .product-slide__image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      will-change: transform;
      transition: transform 320ms ease;
    }

    .product-slide:hover .product-slide__image {
      transform: scale(1.06) !important;
    }

    .product-slide__overlay {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      background: linear-gradient(180deg, rgb(41 38 31 / 0.08), rgb(41 38 31 / 0.58));
      opacity: 0;
      transition: opacity 220ms ease;
    }

    .product-slide:hover .product-slide__overlay,
    .product-slide:focus-within .product-slide__overlay {
      opacity: 1;
    }

    .product-slide__overlay span {
      padding: 0.75rem 1rem;
      border-radius: 999px;
      color: #fff9f1;
      background: linear-gradient(135deg, #b5560a, #d4a017);
      font: 700 0.9rem var(--font-body, 'Montserrat', sans-serif);
      letter-spacing: 0.02em;
    }

    .product-slide__body {
      display: grid;
      gap: 0.45rem;
      padding: 1rem 0.2rem 0.1rem;
    }

    .product-slide__category {
      margin: 0;
      color: color-mix(in srgb, var(--product-accent) 78%, #5d4a2b);
      font: 700 0.78rem var(--font-body, 'Montserrat', sans-serif);
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }

    .product-slide__name {
      margin: 0;
      color: #3f3426;
      font-family: var(--font-display, 'Playfair Display', serif);
      font-size: 1.55rem;
      line-height: 1.05;
    }

    @media (max-width: 720px) {
      .products-slider { padding-inline: 0.75rem; }
      .products-slider__header { align-items: start; flex-direction: column; }
    }
  `,
})
export class ProductsSliderComponent {
  protected readonly previousIcon = faChevronLeft;
  protected readonly nextIcon = faChevronRight;

  protected readonly products: ProductSlide[] = [
    {
      name: 'Olio essenziale agrumato',
      category: 'Cura quotidiana',
      image: '/presentation/Olio_Agrumato.webp',
      accent: '#d4a017',
      width: 360,
      height: 450,
    },
    {
      name: 'Erbe per dispensa lenta',
      category: 'Sfuso selezionato',
      image: '/presentation/Erbe.jpg',
      accent: '#7a9e7e',
      width: 360,
      height: 450,
    },
    {
      name: 'Ceci sfusi biologici',
      category: 'Sfuso selezionato',
      image: '/presentation/Sfusi.jpg',
      accent: '#b5560a',
      width: 360,
      height: 450,
    },
  ];

  protected readonly activeIndex = signal(0);
  private readonly touchStartX = signal<number | null>(null);
  protected readonly trackTransform = computed(() => `translateX(-${this.activeIndex() * 100}%)`);

  protected goPrevious(): void {
    this.activeIndex.update((index) => (index - 1 + this.products.length) % this.products.length);
  }

  protected goNext(): void {
    this.activeIndex.update((index) => (index + 1) % this.products.length);
  }

  protected onTouchStart(clientX: number): void {
    this.touchStartX.set(clientX);
  }

  protected onTouchEnd(clientX: number): void {
    const start = this.touchStartX();
    this.touchStartX.set(null);

    if (start === null) {
      return;
    }

    const delta = clientX - start;

    if (Math.abs(delta) < 40) {
      return;
    }

    if (delta < 0) {
      this.goNext();
      return;
    }

    this.goPrevious();
  }

  protected imageTransform(index: number): string {
    const offset = index - this.activeIndex();
    return `scale(1.02) translate3d(${offset * 8}px, 0, 0)`;
  }
}