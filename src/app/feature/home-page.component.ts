import { ChangeDetectionStrategy, Component } from '@angular/core';

import { GlassCardComponent } from './glass-card.component';
import { HeroSectionComponent } from './hero-section.component';
import { PhilosophySectionComponent } from './philosophy-section.component';
import { PlasticSavingsCalculatorComponent } from './plastic-savings-calculator.component';
import { ProductsSliderComponent } from './products-slider.component';
import { GuidePageComponent } from './guide-page.component';

@Component({
  selector: 'app-home-page',
  imports: [
    HeroSectionComponent,
    GlassCardComponent,
    PhilosophySectionComponent,
    ProductsSliderComponent,
    PlasticSavingsCalculatorComponent,
    GuidePageComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero-section />

    <main class="page-main">
      <section class="intro-section" aria-labelledby="intro-title">
        <div class="intro-section__copy">
          <p class="intro-section__eyebrow">Sfusi a Km0</p>
          <h2 id="intro-title">Sapori locali, spesa leggera e gesti quotidiani piu consapevoli.</h2>
          <p>
            Selezioniamo prodotti del territorio, stagionali e sfusi per aiutarti a riempire la
            dispensa con qualita, meno imballaggi e una filiera piu vicina.
          </p>
        </div>

        <div class="intro-section__cards">
          <app-glass-card
            title="Filiera vicina"
            description="Legumi, cereali, farine e specialita arrivano da produttori locali scelti per trasparenza, qualita e stagionalita."
            accentColor="giallo-ocra"
          />
          <app-glass-card
            title="Spesa senza sprechi"
            description="Porti i tuoi contenitori o usi i nostri sacchetti compostabili, acquistando solo la quantita che ti serve davvero."
            accentColor="verde-salvia"
          />
          <app-glass-card
            title="Qualita quotidiana"
            description="Una selezione pensata per la dispensa di ogni giorno: ingredienti essenziali, gusto autentico e attenzione all'origine."
            accentColor="marrone-terra-cotta"
          />
        </div>
      </section>

      <app-products-slider />

      <app-philosophy-section />

      <app-plastic-savings-calculator />

      <app-guide-page />
    </main>
  `,
  styles: `
    :host { display: block; }
    .page-main { padding: 2.5rem 1rem 0; }
    .intro-section {
      width: min(100%, 74rem);
      margin-inline: auto;
      display: grid;
      gap: 1.75rem;
    }
    .intro-section__copy {
      max-width: 44rem;
      display: grid;
      gap: 0.9rem;
    }
    .intro-section__eyebrow {
      margin: 0;
      color: #7a9e7e;
      font: 700 0.78rem var(--font-body, 'Montserrat', sans-serif);
      letter-spacing: 0.18em;
      text-transform: uppercase;
    }
    .intro-section__copy h2 {
      margin: 0;
      color: #3f3426;
      font-size: clamp(2rem, 4vw, 3.25rem);
      line-height: 1;
    }
    .intro-section__copy p:last-child {
      margin: 0;
      color: rgb(63 52 38 / 0.8);
      font: 500 1rem/1.8 var(--font-body, 'Montserrat', sans-serif);
    }
    .intro-section__cards {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1rem;
    }
    @media (max-width: 960px) {
      .intro-section__cards { grid-template-columns: 1fr; }
    }
    @media (max-width: 640px) {
      .page-main { padding-inline: 0.75rem; }
    }
  `,
})
export class HomePageComponent {}