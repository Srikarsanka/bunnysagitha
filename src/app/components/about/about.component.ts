import {
  Component,
  DestroyRef,
  ElementRef,
  inject,
  OnInit,
  signal,
  viewChild,
} from '@angular/core';
import { ABOUT_DATA } from '../../data/about.data';

const COUNT_DURATION_MS = 1200;

export interface StatementSegment {
  text: string;
  highlighted: boolean;
}

/**
 * Editorial About section styled like film studio credits, with clip-path
 * portrait reveal, hairline-separated <dl> credits, and a count-up strip.
 */
@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly layoutRef = viewChild<ElementRef<HTMLElement>>('aboutLayout');
  private readonly statsRef = viewChild<ElementRef<HTMLElement>>('statsStrip');

  protected readonly data = ABOUT_DATA;
  protected readonly isRevealed = signal<boolean>(false);
  protected readonly prefersReducedMotion = signal<boolean>(false);
  protected readonly animatedValues = signal<readonly number[]>(
    ABOUT_DATA.stats.map(() => 0)
  );

  private layoutObserver: IntersectionObserver | null = null;
  private statsObserver: IntersectionObserver | null = null;
  private rafId: number | null = null;
  private hasCounted = false;

  ngOnInit(): void {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.prefersReducedMotion.set(motionQuery.matches);

    if (motionQuery.matches || typeof IntersectionObserver === 'undefined') {
      this.revealImmediately();
      return;
    }

    const onMotionChange = (event: MediaQueryListEvent): void => {
      this.prefersReducedMotion.set(event.matches);
      if (event.matches) {
        this.revealImmediately();
      }
    };
    motionQuery.addEventListener('change', onMotionChange);

    // Defer observer setup slightly until viewChild elements exist
    const setupTimer = setTimeout(() => this.observeSections(), 0);

    this.destroyRef.onDestroy(() => {
      clearTimeout(setupTimer);
      motionQuery.removeEventListener('change', onMotionChange);
      this.layoutObserver?.disconnect();
      this.statsObserver?.disconnect();
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
      }
    });
  }

  protected statementSegments(): readonly StatementSegment[] {
    const { statement, statementHighlight } = this.data;
    if (!statementHighlight) {
      return [{ text: statement, highlighted: false }];
    }

    const index = statement.indexOf(statementHighlight);
    if (index === -1) {
      return [{ text: statement, highlighted: false }];
    }

    const before = statement.slice(0, index);
    const after = statement.slice(index + statementHighlight.length);
    return [
      ...(before ? [{ text: before, highlighted: false }] : []),
      { text: statementHighlight, highlighted: true },
      ...(after ? [{ text: after, highlighted: false }] : []),
    ];
  }

  protected formatStat(index: number): string {
    const stat = this.data.stats[index];
    const current = this.animatedValues()[index] ?? 0;
    return `${current}${stat?.suffix ?? ''}`;
  }

  private observeSections(): void {
    const layoutEl = this.layoutRef()?.nativeElement;
    if (layoutEl) {
      this.layoutObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            this.isRevealed.set(true);
            this.layoutObserver?.disconnect();
          }
        },
        { threshold: 0.12 }
      );
      this.layoutObserver.observe(layoutEl);
    }

    const statsEl = this.statsRef()?.nativeElement;
    if (statsEl && this.data.stats.length > 0) {
      this.statsObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting) && !this.hasCounted) {
            this.hasCounted = true;
            this.statsObserver?.disconnect();
            this.runCountUp();
          }
        },
        { threshold: 0.25 }
      );
      this.statsObserver.observe(statsEl);
    }
  }

  private revealImmediately(): void {
    this.isRevealed.set(true);
    this.hasCounted = true;
    this.animatedValues.set(this.data.stats.map((stat) => stat.value));
  }

  private runCountUp(): void {
    const targets = this.data.stats.map((stat) => stat.value);
    const startTime = performance.now();

    const step = (now: number): void => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / COUNT_DURATION_MS, 1);
      // Ease-out cubic deceleration
      const eased = 1 - Math.pow(1 - progress, 3);

      this.animatedValues.set(targets.map((target) => Math.round(target * eased)));

      if (progress < 1) {
        this.rafId = requestAnimationFrame(step);
      } else {
        this.rafId = null;
      }
    };

    this.rafId = requestAnimationFrame(step);
  }
}
