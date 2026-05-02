import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [ReactiveFormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer" aria-labelledby="footer-title">
      <div class="footer__shell">
        <div class="footer__grid">
          <section class="footer__column footer__column--brand" aria-labelledby="footer-title">
            <a class="footer__brand" routerLink="/" aria-label="Bottega Mezzo Pieno home">
              <svg
                class="footer__logo"
                viewBox="0 0 220 58"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M20 40C28 23 37 14 50 14C64 14 72 22 72 31C72 40 65 46 54 46H29" />
                <path d="M89 18V44" />
                <path d="M89 18H109C118 18 124 23 124 31C124 39 118 44 109 44H89" />
                <path d="M139 44V18L158 37L176 18V44" />
                <path d="M191 18V44" />
                <path d="M14 51H204" class="footer__logo-accent" />
              </svg>
              <span class="footer__wordmark">
                <strong id="footer-title">Bottega Mezzo Pieno</strong>
                <span>Materia gentile per giorni pieni.</span>
              </span>
            </a>

            <p class="footer__claim">
              Oggetti, colori e dettagli che portano calma, calore e un ottimismo concreto
              negli spazi quotidiani.
            </p>

            <div class="footer__socials" aria-label="Canali social">
              <a
                class="footer__social-link"
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3.5" y="3.5" width="17" height="17" rx="5"></rect>
                  <circle cx="12" cy="12" r="4.2"></circle>
                  <circle cx="17.2" cy="6.8" r="1"></circle>
                </svg>
              </a>
              <a
                class="footer__social-link"
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M13.4 20.5V12.9H16L16.4 9.8H13.4V7.8C13.4 6.9 13.7 6.2 15 6.2H16.5V3.4C16.2 3.3 15.3 3.2 14.2 3.2C11.9 3.2 10.3 4.6 10.3 7.3V9.8H7.8V12.9H10.3V20.5"></path>
                </svg>
              </a>
            </div>
          </section>

          <nav class="footer__column footer__column--links" aria-label="Link rapidi">
            <p class="footer__heading">Link rapidi</p>
            <a class="footer__nav-link" routerLink="/">Home</a>
            <a class="footer__nav-link" routerLink="/">Collezione</a>
            <a class="footer__nav-link" routerLink="/">Materiali</a>
            <a class="footer__nav-link" routerLink="/">Storie</a>
            <a class="footer__nav-link" routerLink="/">Contatti</a>
          </nav>

          <section class="footer__column footer__column--newsletter" aria-labelledby="newsletter-title">
            <p class="footer__heading" id="newsletter-title">Gocce di Ottimismo</p>
            <p class="footer__newsletter-copy">
              Una mail gentile ogni tanto: novita, piccoli lanci e ispirazioni per la casa.
            </p>

            <form class="footer__newsletter" (ngSubmit)="onSubmit()" novalidate>
              <label class="footer__label" for="newsletter-email">Email</label>
              <div class="footer__field-row">
                <input
                  id="newsletter-email"
                  class="footer__input"
                  type="email"
                  autocomplete="email"
                  placeholder="nome@email.it"
                  [formControl]="emailControl"
                  [attr.aria-invalid]="showError()"
                  [attr.aria-describedby]="showError() ? 'newsletter-error' : 'newsletter-help'"
                />
                <button class="footer__submit" type="submit">Iscrivimi</button>
              </div>

              <p class="footer__help" id="newsletter-help">
                Nessuno spam. Solo aggiornamenti essenziali e buone energie.
              </p>

              @if (showError()) {
                <p class="footer__error" id="newsletter-error">Inserisci un indirizzo email valido.</p>
              }

              @if (submittedEmail()) {
                <p class="footer__success">Grazie. La tua goccia di ottimismo e in arrivo.</p>
              }
            </form>
          </section>
        </div>

        <div class="footer__bottom">
          <p class="footer__small">© 2026 Bottega Mezzo Pieno. Artigianato, calma e colore.</p>
          <p class="footer__small">P.IVA immaginaria per il prototipo.</p>
        </div>
      </div>
    </footer>
  `,
  styles: `
    :host {
      display: block;
    }

    .footer {
      padding: 2rem 1rem 1.25rem;
      color: #3f3426;
    }

    .footer__shell {
      width: min(100%, 74rem);
      margin-inline: auto;
      padding: 1.5rem;
      border: 1px solid rgb(181 86 10 / 0.14);
      border-radius: 2rem;
      font-family: var(--font-body, 'Montserrat', sans-serif);
      background:
        radial-gradient(circle at top right, rgb(122 158 126 / 0.13), transparent 30%),
        linear-gradient(180deg, rgb(245 240 232 / 0.98), rgb(240 233 221 / 0.95));
      box-shadow:
        0 22px 48px rgb(74 62 38 / 0.08),
        inset 0 1px 0 rgb(255 255 255 / 0.5);
    }

    .footer__grid {
      display: grid;
      grid-template-columns: 1.3fr 0.8fr 1.1fr;
      gap: 1.6rem;
      align-items: start;
    }

    .footer__column {
      display: grid;
      gap: 1rem;
      min-width: 0;
    }

    .footer__brand {
      display: inline-flex;
      align-items: center;
      gap: 0.85rem;
      color: inherit;
      text-decoration: none;
    }

    .footer__logo {
      width: 4rem;
      height: auto;
      flex: none;
    }

    .footer__logo path {
      stroke: #7a9e7e;
      stroke-width: 4;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .footer__logo-accent {
      stroke: #d4a017;
      stroke-width: 3;
    }

    .footer__wordmark {
      display: grid;
      gap: 0.25rem;
      line-height: 1.05;
    }

    .footer__wordmark strong {
      font-family: var(--font-display, 'Playfair Display', serif);
      font-size: 1.2rem;
      font-weight: 700;
    }

    .footer__wordmark span {
      color: rgb(63 52 38 / 0.74);
      font-size: 0.78rem;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }

    .footer__claim,
    .footer__newsletter-copy,
    .footer__help,
    .footer__small {
      margin: 0;
      color: rgb(63 52 38 / 0.78);
      font-size: 0.94rem;
      line-height: 1.7;
    }

    .footer__heading,
    .footer__label {
      margin: 0;
      color: #5c481f;
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }

    .footer__socials {
      display: flex;
      gap: 0.75rem;
      align-items: center;
    }

    .footer__social-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 2.75rem;
      aspect-ratio: 1;
      border: 1px solid rgb(122 158 126 / 0.22);
      border-radius: 999px;
      color: #7a9e7e;
      background: rgb(255 255 255 / 0.48);
      transition:
        transform 180ms ease,
        color 180ms ease,
        border-color 180ms ease,
        background-color 180ms ease;
    }

    .footer__social-link:hover,
    .footer__social-link:focus-visible {
      border-color: rgb(181 86 10 / 0.28);
      color: #b5560a;
      background: rgb(212 160 23 / 0.12);
      outline: none;
      transform: translateY(-1px);
    }

    .footer__social-link svg {
      width: 1.15rem;
      height: 1.15rem;
      stroke: currentColor;
      stroke-width: 1.85;
    }

    .footer__column--links {
      align-content: start;
    }

    .footer__nav-link {
      width: fit-content;
      color: #4a3d2b;
      font-size: 0.96rem;
      font-weight: 600;
      text-decoration: none;
      transition: color 180ms ease, transform 180ms ease;
    }

    .footer__nav-link:hover,
    .footer__nav-link:focus-visible {
      color: #b5560a;
      outline: none;
      transform: translateX(2px);
    }

    .footer__newsletter {
      display: grid;
      gap: 0.7rem;
    }

    .footer__field-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 0.7rem;
      align-items: center;
    }

    .footer__input {
      min-height: 3rem;
      width: 100%;
      padding: 0 1rem;
      border: 1px solid rgb(122 158 126 / 0.25);
      border-radius: 999px;
      color: #3f3426;
      background: rgb(255 255 255 / 0.72);
      font: inherit;
      transition: border-color 180ms ease, box-shadow 180ms ease, background-color 180ms ease;
    }

    .footer__input::placeholder {
      color: rgb(74 61 43 / 0.48);
    }

    .footer__input:focus-visible {
      border-color: #7a9e7e;
      outline: none;
      box-shadow: 0 0 0 4px rgb(122 158 126 / 0.14);
      background: rgb(255 255 255 / 0.92);
    }

    .footer__submit {
      min-height: 3rem;
      padding: 0 1.15rem;
      border: 0;
      border-radius: 999px;
      color: #fffaf0;
      background: linear-gradient(135deg, #b5560a, #d4a017);
      font-size: 0.94rem;
      font-weight: 700;
      cursor: pointer;
      transition: transform 180ms ease, box-shadow 180ms ease, filter 180ms ease;
    }

    .footer__submit:hover,
    .footer__submit:focus-visible {
      outline: none;
      filter: saturate(1.08);
      transform: translateY(-1px);
      box-shadow: 0 10px 22px rgb(181 86 10 / 0.18);
    }

    .footer__error,
    .footer__success {
      margin: 0;
      font-size: 0.88rem;
      font-weight: 600;
    }

    .footer__error {
      color: #9d4e1b;
    }

    .footer__success {
      color: #537357;
    }

    .footer__bottom {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
      margin-top: 1.6rem;
      padding-top: 1.15rem;
      border-top: 1px solid rgb(181 86 10 / 0.12);
    }

    @media (max-width: 920px) {
      .footer__grid {
        grid-template-columns: 1fr;
      }

      .footer__bottom {
        flex-direction: column;
      }
    }

    @media (max-width: 640px) {
      .footer {
        padding-inline: 0.75rem;
      }

      .footer__shell {
        padding: 1.2rem;
        border-radius: 1.5rem;
      }

      .footer__field-row {
        grid-template-columns: 1fr;
      }

      .footer__submit {
        width: 100%;
      }
    }
  `,
})
export class FooterComponent {
  readonly emailControl = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });

  private readonly submitted = signal(false);
  private readonly lastSubmittedEmail = signal('');

  protected readonly showError = computed(
    () => this.submitted() && this.emailControl.invalid,
  );
  protected readonly submittedEmail = computed(() => this.lastSubmittedEmail());

  protected onSubmit(): void {
    this.submitted.set(true);
    this.emailControl.markAsTouched();

    if (this.emailControl.invalid) {
      this.lastSubmittedEmail.set('');
      return;
    }

    this.lastSubmittedEmail.set(this.emailControl.getRawValue());
    this.emailControl.reset('');
  }
}