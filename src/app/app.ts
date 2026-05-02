import { Component } from '@angular/core';

import { FooterComponent } from './feature/footer.component';
import { GlassCardComponent } from './feature/glass-card.component';
import { HeroSectionComponent } from './feature/hero-section.component';
import { NavbarComponent } from './feature/navbar.component';
import { PhilosophySectionComponent } from './feature/philosophy-section.component';
import { PlasticSavingsCalculatorComponent } from './feature/plastic-savings-calculator.component';
import { ProductsSliderComponent } from './feature/products-slider.component';

@Component({
  selector: 'app-root',
  imports: [
    NavbarComponent,
    HeroSectionComponent,
    GlassCardComponent,
    PhilosophySectionComponent,
    ProductsSliderComponent,
    PlasticSavingsCalculatorComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
