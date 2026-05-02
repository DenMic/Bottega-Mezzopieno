import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

type MetricKey = 'bottles' | 'co2' | 'trees';

type MetricCard = {
  key: MetricKey;
  label: string;
  accent: string;
  suffix: string;
  precision?: number;
};

@Component({
  selector: 'app-plastic-savings-calculator',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block',
  },
  template: `
    <section class="calculator" aria-labelledby="calculator-title">
      <div class="calculator__panel">
        <div class="calculator__intro">
          <p class="calculator__eyebrow">Impatto misurabile</p>
          <h2 id="calculator-title" class="calculator__title">Plastic Savings Calculator</h2>
          <p class="calculator__description">
            Muovi il cursore per stimare quanto packaging monouso puoi evitare in un anno,
            convertendo una parte della spesa settimanale in acquisti piu sfusi e consapevoli.
          </p>
        </div>

        <div class="calculator__control">
          <div class="calculator__control-header">
            <label class="calculator__label" for="products-per-week">
              Prodotti acquistati a settimana
            </label>
            <output class="calculator__value-badge" for="products-per-week">
              {{ weeklyProducts() }}
            </output>
          </div>

          <input
            id="products-per-week"
            class="calculator__slider"
            type="range"
            min="1"
            max="20"
            step="1"
            [value]="weeklyProducts()"
            (input)="updateWeeklyProducts($any($event.target).value)"
            aria-describedby="calculator-assumption"
          />

          <div class="calculator__range-scale" aria-hidden="true">
            <span>1</span>
            <span>20</span>
          </div>

          <p id="calculator-assumption" class="calculator__assumption">
            Stima basata su 1 contenitore di plastica evitato per prodotto, 0,09 kg di CO₂ per
            contenitore e 21 kg di CO₂ assorbiti da un albero in un anno.
          </p>
        </div>

        <div class="calculator__metrics">
          @for (metric of metricCards; track metric.key) {
            <article class="metric-card" [style.--metric-accent]="metric.accent">
              <p class="metric-card__label">{{ metric.label }}</p>
              <p class="metric-card__value">
                {{ formatMetric(metric.key, metric.precision ?? 0) }}
                <span>{{ metric.suffix }}</span>
              </p>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }

    .calculator {
      width: min(100%, 74rem);
      margin-inline: auto;
      padding: 2.5rem 1rem;
    }

    .calculator__panel {
      display: grid;
      gap: 1.5rem;
      padding: clamp(1.35rem, 2vw, 1.8rem);
      border: 1px solid rgb(255 255 255 / 0.34);
      border-radius: 2rem;
      background:
        radial-gradient(circle at top right, rgb(122 158 126 / 0.14), transparent 28%),
        linear-gradient(150deg, rgb(255 255 255 / 0.3), rgb(255 255 255 / 0.12)),
        linear-gradient(135deg, rgb(245 240 232 / 0.72), rgb(245 240 232 / 0.36));
      box-shadow:
        0 20px 48px rgb(74 62 38 / 0.08),
        inset 0 1px 0 rgb(255 255 255 / 0.44);
      backdrop-filter: blur(18px) saturate(145%);
      -webkit-backdrop-filter: blur(18px) saturate(145%);
    }

    .calculator__intro {
      max-width: 43rem;
      display: grid;
      gap: 0.85rem;
    }

    .calculator__eyebrow {
      margin: 0;
      color: #7a9e7e;
      font: 700 0.78rem var(--font-body, 'Montserrat', sans-serif);
      letter-spacing: 0.18em;
      text-transform: uppercase;
    }

    .calculator__title {
      margin: 0;
      color: #3f3426;
      font-family: var(--font-display, 'Playfair Display', serif);
      font-size: clamp(2rem, 4vw, 3.2rem);
      line-height: 1;
    }

    .calculator__description,
    .calculator__assumption {
      margin: 0;
      color: rgb(63 52 38 / 0.8);
      font: 500 1rem/1.8 var(--font-body, 'Montserrat', sans-serif);
    }

    .calculator__control {
      display: grid;
      gap: 0.75rem;
      padding: 1.1rem 1.15rem;
      border-radius: 1.5rem;
      background: rgb(255 255 255 / 0.32);
      box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.48);
    }

    .calculator__control-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }

    .calculator__label {
      color: #5c481f;
      font: 700 0.8rem var(--font-body, 'Montserrat', sans-serif);
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }

    .calculator__value-badge {
      min-width: 3rem;
      padding: 0.45rem 0.75rem;
      border-radius: 999px;
      color: #fff9f1;
      background: linear-gradient(135deg, #7a9e7e, #5f8363);
      font: 700 1rem var(--font-body, 'Montserrat', sans-serif);
      text-align: center;
    }

    .calculator__slider {
      width: 100%;
      accent-color: #b5560a;
      cursor: pointer;
    }

    .calculator__range-scale {
      display: flex;
      justify-content: space-between;
      color: rgb(63 52 38 / 0.68);
      font: 600 0.82rem var(--font-body, 'Montserrat', sans-serif);
    }

    .calculator__metrics {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1rem;
    }

    .metric-card {
      --metric-accent: #7a9e7e;
      display: grid;
      gap: 0.55rem;
      min-height: 10.75rem;
      padding: 1.2rem;
      border: 1px solid color-mix(in srgb, var(--metric-accent) 20%, white);
      border-radius: 1.5rem;
      background:
        linear-gradient(160deg, rgb(255 255 255 / 0.4), rgb(255 255 255 / 0.18)),
        linear-gradient(135deg, color-mix(in srgb, var(--metric-accent) 8%, #f5f0e8), rgb(245 240 232 / 0.54));
      box-shadow: 0 14px 28px rgb(74 62 38 / 0.08);
    }

    .metric-card__label {
      margin: 0;
      color: color-mix(in srgb, var(--metric-accent) 78%, #5d4a2b);
      font: 700 0.78rem var(--font-body, 'Montserrat', sans-serif);
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }

    .metric-card__value {
      margin: 0;
      color: #3f3426;
      font-family: var(--font-display, 'Playfair Display', serif);
      font-size: clamp(2rem, 4vw, 3rem);
      line-height: 0.95;
    }

    .metric-card__value span {
      display: block;
      margin-top: 0.55rem;
      color: rgb(63 52 38 / 0.72);
      font: 600 0.92rem var(--font-body, 'Montserrat', sans-serif);
    }

    @media (max-width: 960px) {
      .calculator__metrics { grid-template-columns: 1fr; }
      .metric-card { min-height: auto; }
    }

    @media (max-width: 640px) {
      .calculator { padding-inline: 0.75rem; }
      .calculator__control-header { align-items: start; flex-direction: column; }
    }
  `,
})
export class PlasticSavingsCalculatorComponent {
  private static readonly WEEKS_PER_YEAR = 52;
  private static readonly CO2_PER_BOTTLE_KG = 0.09;
  private static readonly CO2_PER_TREE_KG = 21;

  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  protected readonly weeklyProducts = signal(6);

  private readonly targetBottles = computed(
    () => this.weeklyProducts() * PlasticSavingsCalculatorComponent.WEEKS_PER_YEAR,
  );
  private readonly targetCo2 = computed(
    () => this.targetBottles() * PlasticSavingsCalculatorComponent.CO2_PER_BOTTLE_KG,
  );
  private readonly targetTrees = computed(
    () => this.targetCo2() / PlasticSavingsCalculatorComponent.CO2_PER_TREE_KG,
  );

  private readonly animatedBottles = signal(this.targetBottles());
  private readonly animatedCo2 = signal(this.targetCo2());
  private readonly animatedTrees = signal(this.targetTrees());

  protected readonly metricCards: MetricCard[] = [
    {
      key: 'bottles',
      label: 'Plastica evitata',
      accent: '#7a9e7e',
      suffix: 'bottiglie/anno',
    },
    {
      key: 'co2',
      label: 'CO₂ evitata',
      accent: '#b5560a',
      suffix: 'kg di CO₂',
      precision: 1,
    },
    {
      key: 'trees',
      label: 'Equivalente alberi',
      accent: '#d4a017',
      suffix: 'alberi piantati',
      precision: 1,
    },
  ];

  constructor() {
    effect((onCleanup) => {
      const bottles = this.targetBottles();
      const co2 = this.targetCo2();
      const trees = this.targetTrees();

      if (!this.isBrowser) {
        this.animatedBottles.set(bottles);
        this.animatedCo2.set(co2);
        this.animatedTrees.set(trees);
        return;
      }

      const start = performance.now();
      const duration = 720;
      const fromBottles = this.animatedBottles();
      const fromCo2 = this.animatedCo2();
      const fromTrees = this.animatedTrees();
      let frameId = 0;

      const step = (timestamp: number) => {
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        this.animatedBottles.set(fromBottles + (bottles - fromBottles) * eased);
        this.animatedCo2.set(fromCo2 + (co2 - fromCo2) * eased);
        this.animatedTrees.set(fromTrees + (trees - fromTrees) * eased);

        if (progress < 1) {
          frameId = requestAnimationFrame(step);
        }
      };

      frameId = requestAnimationFrame(step);

      onCleanup(() => {
        cancelAnimationFrame(frameId);
      });
    });

    this.destroyRef.onDestroy(() => undefined);
  }

  protected updateWeeklyProducts(value: string): void {
    const nextValue = Number(value);

    if (Number.isFinite(nextValue)) {
      this.weeklyProducts.set(Math.min(20, Math.max(1, Math.round(nextValue))));
    }
  }

  protected formatMetric(metric: MetricKey, precision: number): string {
    const value =
      metric === 'bottles'
        ? this.animatedBottles()
        : metric === 'co2'
          ? this.animatedCo2()
          : this.animatedTrees();

    return new Intl.NumberFormat('it-IT', {
      minimumFractionDigits: precision,
      maximumFractionDigits: precision,
    }).format(value);
  }
}