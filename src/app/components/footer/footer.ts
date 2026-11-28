import { Component } from '@angular/core';
import { CONTACT_DATA } from '../../data/contact.data';
import { SITE_CONFIG } from '../../data/site.config';

/**
 * Quiet editorial footer with copyright, smooth section anchors, and Back to top.
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class FooterComponent {
  protected readonly contact = CONTACT_DATA;
  protected readonly navLinks = SITE_CONFIG.navLinks;
  protected readonly currentYear = new Date().getFullYear();

  protected scrollToTarget(event: Event, targetId: string): void {
    event.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
