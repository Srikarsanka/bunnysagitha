import {
  Component,
  DestroyRef,
  ElementRef,
  inject,
  OnInit,
  signal,
  viewChild,
} from '@angular/core';
import { CONTACT_DATA } from '../../data/contact.data';

/**
 * High-confidence editorial Contact section with masked statement reveal,
 * mailto action, clipboard email copy with live region feedback, and studio metadata.
 */
@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly sectionRef = viewChild<ElementRef<HTMLElement>>('contactBody');

  protected readonly data = CONTACT_DATA;
  protected readonly isRevealed = signal<boolean>(false);
  protected readonly copyStatus = signal<'idle' | 'copied' | 'failed'>('idle');

  private observer: IntersectionObserver | null = null;
  private copyResetTimer: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches || typeof IntersectionObserver === 'undefined') {
      this.isRevealed.set(true);
      return;
    }

    const setupTimer = setTimeout(() => {
      const el = this.sectionRef()?.nativeElement;
      if (!el) return;

      this.observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            this.isRevealed.set(true);
            this.observer?.disconnect();
          }
        },
        { threshold: 0.12 }
      );
      this.observer.observe(el);
    }, 0);

    this.destroyRef.onDestroy(() => {
      clearTimeout(setupTimer);
      this.observer?.disconnect();
      if (this.copyResetTimer) {
        clearTimeout(this.copyResetTimer);
      }
    });
  }

  protected async copyEmail(): Promise<void> {
    if (this.copyResetTimer) {
      clearTimeout(this.copyResetTimer);
    }

    const copied = await this.writeToClipboard(this.data.email);
    this.copyStatus.set(copied ? 'copied' : 'failed');

    this.copyResetTimer = setTimeout(() => {
      this.copyStatus.set('idle');
    }, 2000);
  }

  protected copyLabel(): string {
    const status = this.copyStatus();
    if (status === 'copied') return 'Copied';
    if (status === 'failed') return 'Copy unavailable';
    return 'Copy email';
  }

  private async writeToClipboard(text: string): Promise<boolean> {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to execCommand fallback if clipboard permission is blocked
      }
    }

    if (typeof document === 'undefined') return false;
    try {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(helper);
      return ok;
    } catch {
      return false;
    }
  }
}
