import { Component, inject, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SEO_CONFIG } from './data/seo.config';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { WorkComponent } from './components/work/work.component';
import { AboutComponent } from './components/about/about.component';
import { ClientsComponent } from './components/clients/clients';
import { ContactComponent } from './components/contact/contact';
import { FooterComponent } from './components/footer/footer';

/**
 * Root application component composing Steps 2-6.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Navbar,
    Hero,
    WorkComponent,
    AboutComponent,
    ClientsComponent,
    ContactComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);

  ngOnInit(): void {
    this.titleService.setTitle(SEO_CONFIG.title);
    this.metaService.updateTag({ name: 'description', content: SEO_CONFIG.description });
  }
}
