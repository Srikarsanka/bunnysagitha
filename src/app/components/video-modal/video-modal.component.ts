import {
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { WorkProject } from '../../data/work.data';

/**
 * Fullscreen video playback dialog supporting native MP4, YouTube (nocookie),
 * and Vimeo embeds. Manages body scroll lock, focus trapping, and keyboard controls.
 */
@Component({
  selector: 'app-video-modal',
  standalone: true,
  templateUrl: './video-modal.component.html',
  styleUrl: './video-modal.component.scss',
})
export class VideoModalComponent {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly destroyRef = inject(DestroyRef);

  private readonly dialogRef = viewChild<ElementRef<HTMLElement>>('dialogContainer');
  private readonly closeBtnRef = viewChild<ElementRef<HTMLButtonElement>>('closeButton');

  readonly project = input<WorkProject | null>(null);
  readonly hasPrev = input<boolean>(false);
  readonly hasNext = input<boolean>(false);

  readonly closed = output<void>();
  readonly previous = output<void>();
  readonly next = output<void>();

  protected readonly safeEmbedUrl = computed<SafeResourceUrl | null>(() => {
    const current = this.project();
    if (!current || current.videoType === 'mp4') return null;

    const embedUrl =
      current.videoType === 'youtube'
        ? this.buildYouTubeEmbedUrl(current.videoUrl)
        : this.buildVimeoEmbedUrl(current.videoUrl);

    return embedUrl ? this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl) : null;
  });

  protected readonly safeMp4Url = computed<SafeResourceUrl | null>(() => {
    const current = this.project();
    if (!current || current.videoType !== 'mp4') return null;

    const trimmed = current.videoUrl.trim();
    const isAllowed =
      trimmed.startsWith('https://') ||
      trimmed.startsWith('http://') ||
      trimmed.startsWith('/');
    return isAllowed ? this.sanitizer.bypassSecurityTrustResourceUrl(trimmed) : null;
  });

  private wasOpen = false;

  constructor() {
    effect(() => {
      const activeProject = this.project();
      if (typeof document === 'undefined') return;

      if (activeProject) {
        document.body.style.overflow = 'hidden';
        // Focus Close only on initial open, or if current focus moved onto a now-disabled Prev/Next button
        const activeEl = document.activeElement as HTMLButtonElement | null;
        if (!this.wasOpen || activeEl?.disabled) {
          setTimeout(() => {
            this.closeBtnRef()?.nativeElement.focus();
          }, 0);
        }
        this.wasOpen = true;
      } else {
        document.body.style.overflow = '';
        this.wasOpen = false;
      }
    });

    const onKeyDown = (event: KeyboardEvent): void => {
      if (!this.project()) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        this.close();
        return;
      }

      if (event.key === 'ArrowLeft' && this.hasPrev()) {
        event.preventDefault();
        this.previous.emit();
        return;
      }

      if (event.key === 'ArrowRight' && this.hasNext()) {
        event.preventDefault();
        this.next.emit();
        return;
      }

      if (event.key === 'Tab') {
        this.trapFocus(event);
      }
    };

    if (typeof document !== 'undefined') {
      document.addEventListener('keydown', onKeyDown);
    }

    this.destroyRef.onDestroy(() => {
      if (typeof document !== 'undefined') {
        document.removeEventListener('keydown', onKeyDown);
        document.body.style.overflow = '';
      }
    });
  }

  protected close(): void {
    this.closed.emit();
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  private trapFocus(event: KeyboardEvent): void {
    const dialog = this.dialogRef()?.nativeElement;
    if (!dialog) return;

    const focusables = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], iframe, video, [tabindex]:not([tabindex="-1"])'
      )
    );
    if (!focusables.length) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  private buildYouTubeEmbedUrl(rawUrl: string): string | null {
    const match = rawUrl.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/|^)([a-zA-Z0-9_-]{11})/
    );
    const videoId = match?.[1];
    return videoId
      ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`
      : null;
  }

  private buildVimeoEmbedUrl(rawUrl: string): string | null {
    const match = rawUrl.match(/(?:vimeo\.com\/(?:video\/)?|^)(\d+)/);
    const videoId = match?.[1];
    return videoId ? `https://player.vimeo.com/video/${videoId}?autoplay=1` : null;
  }
}
