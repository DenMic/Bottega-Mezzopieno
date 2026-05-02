import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type AnimationTarget =
  | string
  | Element
  | Element[]
  | NodeList
  | NodeListOf<Element>;

type SvgPathTarget =
  | string
  | SVGPathElement
  | SVGPathElement[]
  | NodeListOf<SVGPathElement>;

export interface StaggerAnimationOptions {
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  stagger?: number | gsap.StaggerVars;
  duration?: number;
  ease?: string;
  timeline?: gsap.TimelineVars;
}

export interface ScrollRevealOptions {
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  duration?: number;
  ease?: string;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  once?: boolean;
  stagger?: number | gsap.StaggerVars;
  markers?: boolean;
  trigger?: Element | string;
}

export interface SvgDrawAnimationOptions {
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  duration?: number;
  ease?: string;
  stagger?: number | gsap.StaggerVars;
  immediateRender?: boolean;
}

@Injectable({ providedIn: 'root' })
export class AnimationService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly reduceMotion =
    this.isBrowser && globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;

  constructor() {
    if (this.isBrowser) {
      gsap.registerPlugin(ScrollTrigger);
    }
  }

  staggerIn(
    targets: AnimationTarget,
    options: StaggerAnimationOptions = {},
  ): gsap.core.Timeline | null {
    if (!this.isBrowser) {
      return null;
    }

    const {
      from = { autoAlpha: 0, y: 32 },
      to = { autoAlpha: 1, y: 0 },
      stagger = 0.12,
      duration = 0.8,
      ease = 'power3.out',
      timeline,
    } = options;

    if (this.reduceMotion) {
      gsap.set(targets, { clearProps: 'all', ...to });
      return null;
    }

    const animation = gsap.timeline(timeline);
    animation.fromTo(
      targets,
      { ...from },
      { duration, ease, stagger, ...to },
    );

    return animation;
  }

  revealOnScroll(
    targets: AnimationTarget,
    options: ScrollRevealOptions = {},
  ): ScrollTrigger[] {
    if (!this.isBrowser) {
      return [];
    }

    const elements = gsap.utils.toArray<Element>(targets);
    const {
      from = { autoAlpha: 0, y: 40 },
      to = { autoAlpha: 1, y: 0 },
      duration = 0.9,
      ease = 'power3.out',
      start = 'top 82%',
      end,
      scrub = false,
      once = true,
      stagger,
      markers = false,
      trigger,
    } = options;

    if (this.reduceMotion) {
      gsap.set(elements, { clearProps: 'all', ...to });
      return [];
    }

    return elements
      .map((element) =>
        gsap.fromTo(element, { ...from }, {
          duration,
          ease,
          ...to,
          scrollTrigger: {
            trigger: trigger ?? element,
            start,
            end,
            scrub,
            once,
            markers,
          },
          ...(stagger ? { stagger } : {}),
        }).scrollTrigger,
      )
      .filter((scrollTrigger): scrollTrigger is ScrollTrigger => Boolean(scrollTrigger));
  }

  drawSvg(
    targets: SvgPathTarget,
    options: SvgDrawAnimationOptions = {},
  ): gsap.core.Timeline | null {
    if (!this.isBrowser) {
      return null;
    }

    const paths = gsap.utils.toArray<SVGPathElement>(targets);
    const {
      from = { autoAlpha: 0 },
      to = { autoAlpha: 1 },
      duration = 1.2,
      ease = 'power2.inOut',
      stagger = 0.1,
      immediateRender = true,
    } = options;

    if (this.reduceMotion) {
      gsap.set(paths, { clearProps: 'all', ...to });
      return null;
    }

    paths.forEach((path) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
    });

    const animation = gsap.timeline();
    animation.fromTo(
      paths,
      {
        strokeDashoffset: (_index, target) => (target as SVGPathElement).getTotalLength(),
        ...from,
      },
      {
        strokeDashoffset: 0,
        duration,
        ease,
        stagger,
        immediateRender,
        ...to,
      },
    );

    return animation;
  }

  createContext(scope: Element, setup: gsap.ContextFunc): gsap.Context | null {
    if (!this.isBrowser) {
      return null;
    }

    return gsap.context(setup, scope);
  }

  kill(animation?: gsap.core.Animation | ScrollTrigger | null): void {
    animation?.kill();
  }

  killAll(animations: Array<gsap.core.Animation | ScrollTrigger | null | undefined>): void {
    animations.forEach((animation) => animation?.kill());
  }

  refreshScrollTriggers(): void {
    if (this.isBrowser) {
      ScrollTrigger.refresh();
    }
  }
}