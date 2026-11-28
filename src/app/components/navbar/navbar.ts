import { Component, DestroyRef, ElementRef, inject, OnInit, signal, viewChild } from '@angular/core';
import { SITE_CONFIG } from '../../data/site.config';

/**
 * Fixed top navigation bar with scroll-aware surface switching, hide/reveal
 * scroll direction behavior, and a full-screen mobile overlay drawer.
 */
@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly closeButton = viewChild<ElementRef<HTMLButtonElement>>('mobileCloseBtn');
  private readonly openButton = viewChild<ElementRef<HTMLButtonElement>>('mobileOpenBtn');

  protected readonly config = SITE_CONFIG;
  protected readonly isScrolled = signal(false);
  protected readonly isHidden = signal(false);
  protected readonly isMobileMenuOpen = signal(false);

  private lastScrollY = 0;

  ngOnInit(): void {
    if (typeof window === 'undefined') return;

    this.lastScrollY = window.scrollY;
    this.isScrolled.set(this.lastScrollY >= 80);

    const onScroll = (): void => {
      const currentY = window.scrollY;
      this.isScrolled.set(currentY >= 80);

      // Keep navbar visible near the top or while the mobile menu is open
      if (currentY < 80 || this.isMobileMenuOpen()) {
        this.isHidden.set(false);
        this.lastScrollY = currentY;
        return;
      }

      const delta = currentY - this.lastScrollY;
      if (Math.abs(delta) > 4) {
        this.isHidden.set(delta > 0);
        this.lastScrollY = currentY;
      }
    };

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape' && this.isMobileMenuOpen()) {
        this.closeMobileMenu();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKeyDown);

    this.destroyRef.onDestroy(() => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    });
  }

  protected openMobileMenu(): void {
    this.isMobileMenuOpen.set(true);
    this.isHidden.set(false);
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      this.closeButton()?.nativeElement.focus();
    }, 0);
  }

  protected closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
    document.body.style.overflow = '';

    setTimeout(() => {
      this.openButton()?.nativeElement.focus();
    }, 0);
  }

  protected scrollToSection(event: Event, targetId: string): void {
    event.preventDefault();

    if (this.isMobileMenuOpen()) {
      this.isMobileMenuOpen.set(false);
      document.body.style.overflow = '';
    }

    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
