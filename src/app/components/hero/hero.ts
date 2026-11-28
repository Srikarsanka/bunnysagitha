import { Component } from '@angular/core';
import { SITE_CONFIG } from '../../data/site.config';

/**
 * Photo-led Hero opening shot pairing the Cloudinary backdrop with monochrome
 * film treatment, category tags, and the BunnySangitha display heading.
 */
@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly config = SITE_CONFIG;
}
