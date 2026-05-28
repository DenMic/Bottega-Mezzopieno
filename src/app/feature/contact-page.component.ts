import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { icon as fontAwesomeIcon } from '@fortawesome/fontawesome-svg-core';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { isPlatformBrowser } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

type SubmitState = 'idle' | 'sending' | 'success' | 'error';

type ContactFormModel = {
  name: FormControl<string>;
  email: FormControl<string>;
  message: FormControl<string>;
};

@Component({
  selector: 'app-contact-page',
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block',
  },
  template: `
    <main class="contact-page">
      <section class="contact-page__hero" aria-labelledby="contact-page-title">
        <p class="contact-page__eyebrow">Passa a trovarci</p>
        <h1 id="contact-page-title" class="contact-page__title">Contatti</h1>
        <p class="contact-page__description">
          Una mappa dai toni caldi per orientarti, e un form minimale per scriverci senza
          attrito quando vuoi parlare di prodotti, refill o collaborazioni.
        </p>
      </section>

      <section class="contact-card" aria-labelledby="map-title">
        <div class="contact-card__map-shell">
          <div class="contact-card__map-header">
            <div>
              <p class="contact-card__eyebrow">Dove siamo</p>
              <h2 id="map-title" class="contact-card__title">Bottega nel quartiere</h2>
            </div>
            <p class="contact-card__address">Via A. Manzoni 27 Trento</p>
          </div>

          <div #mapRef class="contact-card__map" aria-label="Mappa di Bottega Mezzo Pieno"></div>
        </div>

        <div class="contact-card__form-shell">
          <div class="contact-card__form-copy">
            <p class="contact-card__eyebrow">Scrivici</p>
            <h2 class="contact-card__title">Un messaggio essenziale</h2>
            <p class="contact-card__help">
              Rispondiamo con calma, ma volentieri. Lascia i tuoi riferimenti e il motivo del
              contatto: prepariamo una risposta piu utile e mirata.
            </p>
          </div>

          <form class="contact-form" [formGroup]="contactForm" (ngSubmit)="onSubmit()" novalidate>
            <label class="contact-form__field">
              <span>Nome</span>
              <input type="text" formControlName="name" autocomplete="name" />
            </label>

            <label class="contact-form__field">
              <span>Email</span>
              <input type="email" formControlName="email" autocomplete="email" />
            </label>

            <label class="contact-form__field">
              <span>Messaggio</span>
              <textarea formControlName="message" rows="5"></textarea>
            </label>

            @if (showValidation()) {
              <p class="contact-form__validation">Compila tutti i campi e usa un indirizzo email valido.</p>
            }

            <div class="contact-form__actions">
              <button class="contact-form__submit" type="submit" [disabled]="submitState() === 'sending'">
                {{ submitLabel() }}
              </button>
            </div>

            @if (feedbackMessage()) {
              <p
                class="contact-form__feedback"
                [class.contact-form__feedback--success]="submitState() === 'success'"
                [class.contact-form__feedback--error]="submitState() === 'error'"
              >
                {{ feedbackMessage() }}
              </p>
            }
          </form>
        </div>
      </section>
    </main>
  `,
  styles: `
    :host { display: block; }
    .contact-page {
      width: min(100%, 74rem);
      margin-inline: auto;
      padding: 7rem 1rem 2rem;
      display: grid;
      gap: 1.8rem;
    }
    .contact-page__hero {
      max-width: 42rem;
      display: grid;
      gap: 0.85rem;
    }
    .contact-page__eyebrow,
    .contact-card__eyebrow {
      margin: 0;
      color: #7a9e7e;
      font: 700 0.78rem var(--font-body, 'Montserrat', sans-serif);
      letter-spacing: 0.18em;
      text-transform: uppercase;
    }
    .contact-page__title,
    .contact-card__title {
      margin: 0;
      color: #3f3426;
      font-family: var(--font-display, 'Playfair Display', serif);
      line-height: 1;
    }
    .contact-page__title { font-size: clamp(2.7rem, 5vw, 4.4rem); }
    .contact-card__title { font-size: clamp(1.7rem, 2.4vw, 2.25rem); }
    .contact-page__description,
    .contact-card__help,
    .contact-card__address {
      margin: 0;
      color: rgb(63 52 38 / 0.8);
      font: 500 1rem/1.8 var(--font-body, 'Montserrat', sans-serif);
    }
    .contact-card {
      display: grid;
      grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
      gap: 1rem;
      align-items: start;
    }
    .contact-card__map-shell,
    .contact-card__form-shell {
      padding: 1.35rem;
      border: 1px solid rgb(255 255 255 / 0.32);
      border-radius: 1.9rem;
      background:
        linear-gradient(160deg, rgb(255 255 255 / 0.34), rgb(255 255 255 / 0.14)),
        linear-gradient(135deg, rgb(245 240 232 / 0.74), rgb(245 240 232 / 0.34));
      box-shadow: 0 18px 42px rgb(74 62 38 / 0.08);
      backdrop-filter: blur(18px) saturate(145%);
      -webkit-backdrop-filter: blur(18px) saturate(145%);
    }
    .contact-card__map-header,
    .contact-card__form-copy {
      display: grid;
      gap: 0.7rem;
      margin-bottom: 1rem;
    }
    .contact-card__map {
      min-height: 26rem;
      border-radius: 1.45rem;
      overflow: hidden;
      box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.4);
    }
    .contact-form {
      display: grid;
      gap: 0.9rem;
    }
    .contact-form__field {
      display: grid;
      gap: 0.45rem;
      color: #5c481f;
      font: 700 0.78rem var(--font-body, 'Montserrat', sans-serif);
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }
    .contact-form__field input,
    .contact-form__field textarea {
      width: 100%;
      padding: 0.95rem 1rem;
      border: 1px solid rgb(122 158 126 / 0.22);
      border-radius: 1rem;
      color: #3f3426;
      background: rgb(255 255 255 / 0.68);
      font: 500 0.98rem/1.5 var(--font-body, 'Montserrat', sans-serif);
      resize: vertical;
      transition: border-color 180ms ease, box-shadow 180ms ease, background-color 180ms ease;
    }
    .contact-form__field input:focus-visible,
    .contact-form__field textarea:focus-visible {
      border-color: #7a9e7e;
      outline: none;
      box-shadow: 0 0 0 4px rgb(122 158 126 / 0.14);
      background: rgb(255 255 255 / 0.92);
    }
    .contact-form__validation {
      margin: 0;
      color: #9d4e1b;
      font: 600 0.88rem/1.6 var(--font-body, 'Montserrat', sans-serif);
    }
    .contact-form__actions {
      display: flex;
      justify-content: flex-start;
    }
    .contact-form__submit {
      min-height: 3rem;
      padding: 0 1.2rem;
      border: 0;
      border-radius: 999px;
      color: #fffaf0;
      background: linear-gradient(135deg, #b5560a, #d4a017);
      box-shadow: 0 12px 24px rgb(181 86 10 / 0.18);
      font: 700 0.95rem var(--font-body, 'Montserrat', sans-serif);
      cursor: pointer;
      transition: transform 180ms ease, box-shadow 180ms ease, filter 180ms ease;
    }
    .contact-form__submit:hover,
    .contact-form__submit:focus-visible {
      outline: none;
      filter: saturate(1.06);
      transform: translateY(-1px);
      box-shadow: 0 14px 28px rgb(181 86 10 / 0.24);
    }
    .contact-form__submit:disabled {
      cursor: progress;
      opacity: 0.82;
    }
    .contact-form__feedback {
      margin: 0;
      padding: 0.9rem 1rem;
      border-radius: 1rem;
      font: 600 0.92rem/1.6 var(--font-body, 'Montserrat', sans-serif);
      animation: feedback-pop 320ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .contact-form__feedback--success {
      color: #335639;
      background: rgb(122 158 126 / 0.14);
    }
    .contact-form__feedback--error {
      color: #8a4518;
      background: rgb(181 86 10 / 0.12);
    }
    .brand-marker {
      width: 3.2rem;
      height: 3.2rem;
      transform: translate(-50%, -100%);
    }
    .brand-marker .svg-inline--fa {
      display: block;
      width: 100%;
      height: 100%;
      color: #7a9e7e;
      filter: drop-shadow(0 10px 16px rgb(74 62 38 / 0.18));
    }
    @keyframes feedback-pop {
      from {
        opacity: 0;
        transform: translateY(8px) scale(0.98);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
    @media (max-width: 960px) {
      .contact-card { grid-template-columns: 1fr; }
    }
    @media (max-width: 640px) {
      .contact-page { padding: 6.5rem 0.75rem 2rem; }
      .contact-card__map { min-height: 22rem; }
      .contact-form__actions { display: grid; }
      .contact-form__submit { width: 100%; }
    }
  `,
})
export class ContactPageComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly mapRef = viewChild.required<ElementRef<HTMLDivElement>>('mapRef');
  private timeoutId: ReturnType<typeof setTimeout> | null = null;

  protected readonly submitState = signal<SubmitState>('idle');
  protected readonly contactForm = new FormGroup<ContactFormModel>({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    message: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(12)],
    }),
  });

  protected readonly showValidation = computed(
    () => this.submitState() === 'error' && this.contactForm.invalid,
  );
  protected readonly submitLabel = computed(() =>
    this.submitState() === 'sending' ? 'Invio in corso...' : 'Invia messaggio',
  );
  protected readonly feedbackMessage = computed(() => {
    switch (this.submitState()) {
      case 'success':
        return 'Messaggio inviato. Ti risponderemo con calma e precisione.';
      case 'error':
        return this.contactForm.invalid ? '' : 'Si e verificato un problema durante l invio.';
      default:
        return '';
    }
  });

  constructor() {
    afterNextRender(() => {
      if (this.isBrowser) {
        void this.initializeMap();
      }
    });

    this.destroyRef.onDestroy(() => {
      if (this.timeoutId) {
        clearTimeout(this.timeoutId);
      }
    });
  }

  protected onSubmit(): void {
    this.contactForm.markAllAsTouched();

    if (this.contactForm.invalid) {
      this.submitState.set('error');
      return;
    }

    this.submitState.set('sending');

    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }

    this.timeoutId = setTimeout(() => {
      this.submitState.set('success');
      this.contactForm.reset({
        name: '',
        email: '',
        message: '',
      });
      this.timeoutId = null;
    }, 550);
  }

  private async initializeMap(): Promise<void> {
    const mapHost = this.mapRef().nativeElement;
    const leaflet = await import('leaflet');
    const map = leaflet.map(mapHost, {
      zoomControl: false,
      scrollWheelZoom: false,
    }).setView([46.07310, 11.12515], 17);

    leaflet.tileLayer('https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png', {
      maxZoom: 20,
      attribution:
        '&copy; Stadia Maps, &copy; OpenMapTiles &copy; OpenStreetMap contributors',
    }).addTo(map);

    //leaflet.control.zoom({ position: 'bottomright' }).addTo(map);

    const markerSvg = fontAwesomeIcon(faLocationDot, {
      styles: { color: '#7A9E7E' },
    }).html.join('');

    const icon = leaflet.divIcon({
      className: 'brand-marker',
      html: markerSvg,
      iconSize: [82, 82],
      iconAnchor: [26, 52],
    });

    leaflet.marker([46.07310, 11.12515], { icon }).addTo(map);

    this.destroyRef.onDestroy(() => {
      map.remove();
    });
  }
}