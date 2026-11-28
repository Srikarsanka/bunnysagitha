import {
  Component,
  DestroyRef,
  ElementRef,
  inject,
  OnInit,
  signal,
  viewChild,
} from '@angular/core';
import { CLIENTS_DATA } from '../../data/clients.data';

/**
 * Minimalist Clients / Trusted By grid with hairline-only cell dividers
 * and subtle staggered scroll reveal. Hidden automatically when data is empty.
 */
@Component({
  selector: 'app-clients',
  standalone: true,
  templateUrl: './clients.html',
  styleUrl: './clients.scss',
})
export class ClientsComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly gridRef = viewChild<ElementRef<HTMLElement>>('clientsGrid');

  protected readonly clients = CLIENTS_DATA;
  protected readonly isRevealed = signal<boolean>(false);

  private observer: IntersectionObserver | null = null;

  ngOnInit(): void {
    if (typeof window === 'undefined' || this.clients.length === 0) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches || typeof IntersectionObserver === 'undefined') {
      this.isRevealed.set(true);
      return;
    }

    const setupTimer = setTimeout(() => {
      const el = this.gridRef()?.nativeElement;
      if (!el) return;

      this.observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            this.isRevealed.set(true);
            this.observer?.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      this.observer.observe(el);
    }, 0);

    this.destroyRef.onDestroy(() => {
      clearTimeout(setupTimer);
      this.observer?.disconnect();
    });
  }
}
