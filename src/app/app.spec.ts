import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { App } from './app';
import { CONTACT_DATA } from './data/contact.data';

describe('App (Steps 2-5: Complete Page Sections & Footer)', () => {
  beforeEach(async () => {
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the fixed navbar links and reference hero layout', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const navLinks = Array.from(compiled.querySelectorAll('.navbar__link')).map((el) =>
      el.textContent?.trim()
    );
    expect(navLinks).toEqual(['Work', 'About', 'Contact']);
    expect(compiled.querySelector('.navbar__wordmark')?.textContent?.trim()).toBe('BunnySangitha');

    const heroPhoto = compiled.querySelector<HTMLImageElement>('section#home .photo img');
    expect(heroPhoto?.getAttribute('src')).toBe(
      'https://res.cloudinary.com/djha4r2ys/image/upload/v1795581298/3967de23-c3f9-4e74-9ec1-b26f155ca085.png'
    );

    const tags = Array.from(compiled.querySelectorAll('section#home .tags li')).map((el) =>
      el.textContent?.trim()
    );
    expect(tags).toEqual(['3D Animations', 'Video Editing']);
    expect(compiled.querySelector('section#home h1.hero-title')?.textContent).toContain('Bunny');
    expect(compiled.querySelector('section#home .hero-title__accent')?.textContent?.trim()).toBe(
      'Sangitha'
    );
    expect(compiled.querySelector('section#home .cta')).toBeNull();
  });

  it('should render Selected Work cards, data-driven filters, and open/close modal', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const filters = Array.from(compiled.querySelectorAll('.work__filter')).map((el) =>
      el.textContent?.trim()
    );
    expect(filters).toEqual([
      'All',
      '3D Animation',
      'Trailer Cuts',
      'Edits',
      'Promo Cuts',
      'Brands',
    ]);

    const cards = compiled.querySelectorAll<HTMLButtonElement>('.work-card__trigger');
    expect(cards.length).toBe(5);
    expect(compiled.querySelector('.work__count')?.textContent?.trim()).toBe('05 Projects');
    const allTitles = Array.from(compiled.querySelectorAll('.work-card__title')).map((el) =>
      el.textContent?.trim()
    );
    expect(allTitles).toEqual([
      'Panja Title Card',
      'Panja Trailer 4K',
      'The FLY Man',
      'Chiruta Teaser',
      'Sundog',
    ]);
    const allCategories = Array.from(compiled.querySelectorAll('.work-card__meta-right')).map(
      (el) => el.textContent
    );
    expect(
      allCategories.some((text) => text?.includes('Promo Cuts') || text?.includes('Edits'))
    ).toBe(false);
    expect(cards[0].querySelector('img')?.getAttribute('alt')).toBe(
      'Panja Title Card, 3D Animation by Bunny Sangitha'
    );
    expect(compiled.querySelector('section#home .sr-only')?.textContent).toContain(
      'Bunny Sangitha (BunnySangitha)'
    );

    // Open modal via click on first card
    cards[0].click();
    fixture.detectChanges();
    await fixture.whenStable();

    const dialog = compiled.querySelector('[role="dialog"]');
    expect(dialog).not.toBeNull();
    expect(dialog?.getAttribute('aria-modal')).toBe('true');
    expect(dialog?.getAttribute('aria-label')).toBe('Panja Title Card');
    expect(dialog?.querySelector('iframe')?.getAttribute('src')).toBe(
      'https://www.youtube-nocookie.com/embed/L-gtdua3oMc?autoplay=1&rel=0'
    );

    // Navigate to next project with ArrowRight
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(compiled.querySelector('[role="dialog"]')?.getAttribute('aria-label')).toBe(
      'Panja Trailer 4K'
    );

    // Close modal via Escape key
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('[role="dialog"]')).toBeNull();

    // Verify category filtering updates project count
    const animationFilter = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>('.work__filter')
    ).find((btn) => btn.textContent?.trim() === '3D Animation');
    animationFilter?.click();
    await new Promise((resolve) => setTimeout(resolve, 200));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelectorAll('.work-card__trigger').length).toBe(2);
    expect(compiled.querySelector('.work__count')?.textContent?.trim()).toBe('02 Projects');
    const filteredTitles = Array.from(compiled.querySelectorAll('.work-card__title')).map((el) =>
      el.textContent?.trim()
    );
    expect(filteredTitles).toEqual(['Panja Title Card', 'The FLY Man']);

    const trailerFilter = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>('.work__filter')
    ).find((btn) => btn.textContent?.trim() === 'Trailer Cuts');
    trailerFilter?.click();
    await new Promise((resolve) => setTimeout(resolve, 200));
    fixture.detectChanges();
    await fixture.whenStable();

    const trailerTitles = Array.from(compiled.querySelectorAll('.work-card__title')).map((el) =>
      el.textContent?.trim()
    );
    expect(trailerTitles).toEqual(['Panja Trailer 4K', 'Chiruta Teaser']);

    const promoFilter = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>('.work__filter')
    ).find((btn) => btn.textContent?.trim() === 'Promo Cuts');
    promoFilter?.click();
    await new Promise((resolve) => setTimeout(resolve, 200));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('.work__count')?.textContent?.trim()).toBe('04 Projects');
    const promoTitles = Array.from(compiled.querySelectorAll('.work-card__title')).map((el) =>
      el.textContent?.trim()
    );
    expect(promoTitles).toEqual([
      'Emo Emo Idi — Birthday Promo',
      'Vibe Check — Aadarsha Kutumbam',
      'Aadarsha Kutumbam — Interview Promo',
      'Chennai Love Story — Friends Chit-Chat',
    ]);

    const editsFilter = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>('.work__filter')
    ).find((btn) => btn.textContent?.trim() === 'Edits');
    editsFilter?.click();
    await new Promise((resolve) => setTimeout(resolve, 200));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('.work__count')?.textContent?.trim()).toBe('04 Projects');
    const editsTitles = Array.from(compiled.querySelectorAll('.work-card__title')).map((el) =>
      el.textContent?.trim()
    );
    expect(editsTitles).toEqual(['Jailer', 'BKU Edit', 'Dude', 'DC']);

    const firstEditCard = compiled.querySelector<HTMLButtonElement>('.work-card__trigger');
    firstEditCard?.click();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(compiled.querySelector('[role="dialog"] video.video-modal__media')?.getAttribute('src')).toBe(
      'https://res.cloudinary.com/djha4r2ys/video/upload/v1795889587/Tiger_Ka_Hukum_-_JAILER_2____Jailer2Film__nelsondilipkumar__rajinikanth__jailer2___bunnysangitha_MP4_gakkns.mp4'
    );
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    await fixture.whenStable();

    const brandsFilter = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>('.work__filter')
    ).find((btn) => btn.textContent?.trim() === 'Brands');
    brandsFilter?.click();
    await new Promise((resolve) => setTimeout(resolve, 200));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('.work__count')?.textContent?.trim()).toBe('02 Projects');
    const brandsTitles = Array.from(compiled.querySelectorAll('.work-card__title')).map((el) =>
      el.textContent?.trim()
    );
    expect(brandsTitles).toEqual(['WAPL', 'Sundog']);
  });

  it('should mount, play, and activate hover preview video on desktop pointer hover', async () => {
    const playSpy = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
    const pauseSpy = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});

    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('hover: hover'),
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const firstTrigger = compiled.querySelector<HTMLButtonElement>('.work-card__trigger');
    expect(firstTrigger).not.toBeNull();
    expect(firstTrigger?.querySelector('video.work-card__preview')).toBeNull();

    firstTrigger?.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    await fixture.whenStable();

    const previewVideo = firstTrigger?.querySelector<HTMLVideoElement>('video.work-card__preview');
    expect(previewVideo).not.toBeNull();
    expect(previewVideo?.getAttribute('src')).toBe(
      'https://res.cloudinary.com/djha4r2ys/video/upload/v1795721257/panja_urj37w.mp4'
    );
    expect(previewVideo?.muted).toBe(true);
    expect(playSpy).toHaveBeenCalled();

    previewVideo?.dispatchEvent(new Event('canplay'));
    fixture.detectChanges();
    expect(previewVideo?.classList.contains('work-card__preview--active')).toBe(true);

    if (previewVideo) {
      Object.defineProperty(previewVideo, 'paused', { value: false, configurable: true });
    }
    firstTrigger?.dispatchEvent(new MouseEvent('mouseleave'));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(previewVideo?.classList.contains('work-card__preview--active')).toBe(false);
    expect(pauseSpy).toHaveBeenCalled();
  });

  it('should render About section credits, action links, and numbers strip', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const aboutSection = compiled.querySelector('section#about');
    expect(aboutSection).not.toBeNull();
    expect(aboutSection?.getAttribute('aria-labelledby')).toBe('about-title');
    expect(aboutSection?.querySelector('h2#about-title')?.textContent?.trim()).toBe(
      'I shape raw footage into deliberate stories that hold attention from the first frame to the final cut.'
    );
    expect(
      aboutSection?.querySelector('.about__statement-accent')?.textContent?.trim()
    ).toBe('first frame to the final cut');

    const labels = Array.from(compiled.querySelectorAll('.about__label')).map((el) =>
      el.textContent?.trim()
    );
    expect(labels).toEqual(['Role', 'Services', 'Tools', 'Experience', 'Location']);

    const values = Array.from(compiled.querySelectorAll('.about__value')).map((el) =>
      el.textContent?.replace(/\s+/g, ' ').trim()
    );
    expect(values).toEqual([
      'Video Editor',
      'Video Editing, Animation, Color Grading, 3D Modeling',
      'Premiere Pro/After Effects/Blender',
      '2 years',
      'Hyderabad, IN',
    ]);

    const links = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('.about__link'));
    expect(links.map((a) => a.textContent?.trim())).toEqual([
      'Instagram→',
      'Twitter→',
      'YouTube→',
      'Email→',
    ]);
    expect(links[0].getAttribute('href')).toBe('https://www.instagram.com/bunny_sangitha/');
    expect(links[1].getAttribute('href')).toBe('https://x.com/bunnysangitha');
    expect(links[2].getAttribute('href')).toBe('https://www.youtube.com/@bunnysangitha');
    expect(links.slice(0, 3).every((a) => a.getAttribute('rel') === 'noopener noreferrer')).toBe(
      true
    );

    expect(compiled.querySelectorAll('.about__stat').length).toBe(3);
    const statLabels = Array.from(compiled.querySelectorAll('.about__stat-label')).map((el) =>
      el.textContent?.trim()
    );
    expect(statLabels).toEqual(['Projects', 'Years', 'Brands']);
  });

  it('should render Clients grid, Contact CTA with Copy email, and Footer', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const clientsSection = compiled.querySelector('section#clients');
    expect(clientsSection).not.toBeNull();
    expect(clientsSection?.querySelectorAll('ul.clients__grid > li').length).toBe(8);
    expect(clientsSection?.querySelectorAll('.clients__caption').length).toBe(0);

    const contactSection = compiled.querySelector('section#contact');
    expect(contactSection).not.toBeNull();
    expect(contactSection?.querySelector('h2')?.textContent).toContain('watching.');
    expect(contactSection?.querySelector('.contact__line--accent')?.textContent?.trim()).toBe(
      'watching.'
    );
    expect(contactSection?.querySelector('.contact__status-dot')).not.toBeNull();
    expect(compiled.querySelector('.contact__email')?.getAttribute('href')).toBe(
      `mailto:${CONTACT_DATA.email}`
    );

    const socialLinks = Array.from(
      compiled.querySelectorAll<HTMLAnchorElement>('.contact__detail-link')
    );
    expect(socialLinks.map((a) => a.getAttribute('href'))).toEqual([
      'https://www.instagram.com/bunny_sangitha/',
      'https://x.com/bunnysangitha',
      'https://www.youtube.com/@bunnysangitha',
    ]);
    expect(socialLinks.every((a) => a.getAttribute('rel') === 'noopener noreferrer')).toBe(true);

    const copyBtn = compiled.querySelector<HTMLButtonElement>('.contact__copy');
    expect(copyBtn?.textContent?.trim()).toBe('Copy email');
    copyBtn?.click();
    await new Promise((resolve) => setTimeout(resolve, 0));
    fixture.detectChanges();

    expect(writeText).toHaveBeenCalledWith(CONTACT_DATA.email);
    expect(copyBtn?.textContent?.trim()).toBe('Copied');

    const footer = compiled.querySelector('footer.footer');
    expect(footer?.textContent).toContain(`${new Date().getFullYear()} BunnySangitha`);
    expect(footer?.querySelector('.footer__top')?.getAttribute('href')).toBe('#home');
    const creatorLink = footer?.querySelector<HTMLAnchorElement>('.footer__credit-link');
    expect(footer?.querySelector('.footer__credit')?.textContent).toContain(
      'Created and managed by sankasrikar@gmail.com'
    );
    expect(creatorLink?.getAttribute('href')).toBe('mailto:sankasrikar@gmail.com');
  });
});
