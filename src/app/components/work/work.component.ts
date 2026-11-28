import {
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  OnInit,
  signal,
  untracked,
  viewChildren,
} from '@angular/core';
import { SEO_CONFIG } from '../../data/seo.config';
import { WORK_PROJECTS, WorkProject } from '../../data/work.data';
import { VideoModalComponent } from '../video-modal/video-modal.component';

/**
 * Editorial "Selected Work" section featuring data-driven filtering,
 * asymmetric 12-column layout, lazy desktop hover previews, and modal playback.
 */
@Component({
  selector: 'app-work',
  standalone: true,
  imports: [VideoModalComponent],
  templateUrl: './work.component.html',
  styleUrl: './work.component.scss',
})
export class WorkComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly cardElements = viewChildren<ElementRef<HTMLElement>>('workCardEl');
  private readonly previewVideos = viewChildren<ElementRef<HTMLVideoElement>>('previewVideoEl');

  protected readonly editorName = SEO_CONFIG.name;
  protected readonly projects = WORK_PROJECTS;
  protected readonly activeFilter = signal<string>('All');
  protected readonly isFiltering = signal<boolean>(false);
  protected readonly selectedProjectId = signal<string | null>(null);
  protected readonly prefersReducedMotion = signal<boolean>(false);

  private readonly loadedPreviews = signal<ReadonlySet<string>>(new Set());
  private readonly readyPreviews = signal<ReadonlySet<string>>(new Set());
  private readonly failedPreviews = signal<ReadonlySet<string>>(new Set());
  private readonly activePreviewId = signal<string | null>(null);
  private readonly revealedIds = signal<ReadonlySet<string>>(new Set());

  private lastTriggerEl: HTMLElement | null = null;
  private filterTimerId: ReturnType<typeof setTimeout> | null = null;
  private observer: IntersectionObserver | null = null;

  /** Dynamically derives filter tabs from project data without hardcoding. */
  protected readonly categories = computed<readonly string[]>(() => {
    const unique = Array.from(new Set(this.projects.map((project) => project.category)));
    return ['All', ...unique];
  });

  protected readonly filteredProjects = computed<readonly WorkProject[]>(() => {
    const current = this.activeFilter();
    return current === 'All'
      ? this.projects.filter((project) => !project.excludeFromAll)
      : this.projects.filter((project) => project.category === current);
  });

  protected readonly projectCountLabel = computed<string>(() => {
    const count = this.filteredProjects().length;
    const padded = String(count).padStart(2, '0');
    return `${padded} ${count === 1 ? 'Project' : 'Projects'}`;
  });

  protected readonly selectedIndex = computed<number>(() => {
    const currentId = this.selectedProjectId();
    return currentId
      ? this.filteredProjects().findIndex((project) => project.id === currentId)
      : -1;
  });

  protected readonly selectedProject = computed<WorkProject | null>(() => {
    const idx = this.selectedIndex();
    return idx >= 0 ? this.filteredProjects()[idx] : null;
  });

  protected readonly hasPrev = computed<boolean>(() => this.selectedIndex() > 0);
  protected readonly hasNext = computed<boolean>(() => {
    const idx = this.selectedIndex();
    return idx >= 0 && idx < this.filteredProjects().length - 1;
  });

  constructor() {
    // Observe cards on initial mount and whenever category filter changes
    effect(() => {
      const elements = this.cardElements();
      const reducedMotion = this.prefersReducedMotion();

      this.observer?.disconnect();

      if (reducedMotion || typeof IntersectionObserver === 'undefined') {
        const allIds = new Set(this.filteredProjects().map((project) => project.id));
        this.revealedIds.set(allIds);
        return;
      }

      this.observer = new IntersectionObserver(
        (entries) => {
          const newlyVisible: string[] = [];
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = (entry.target as HTMLElement).dataset['projectId'];
            if (id) newlyVisible.push(id);
            this.observer?.unobserve(entry.target);
          });

          if (newlyVisible.length) {
            this.revealedIds.update((prev) => {
              const next = new Set(prev);
              newlyVisible.forEach((id) => next.add(id));
              return next;
            });
          }
        },
        { threshold: 0.1 }
      );

      elements.forEach((ref) => {
        const el = ref.nativeElement;
        const id = el.dataset['projectId'];
        if (id && !this.revealedIds().has(id)) {
          this.observer?.observe(el);
        }
      });
    });

    // Play/pause mounted preview <video> elements after zoneless DOM updates commit
    effect(() => {
      const activeId = this.activePreviewId();
      const videoRefs = this.previewVideos();
      this.syncPreviewPlayback(activeId, videoRefs);
    });

    this.destroyRef.onDestroy(() => {
      this.observer?.disconnect();
      if (this.filterTimerId) {
        clearTimeout(this.filterTimerId);
      }
    });
  }

  ngOnInit(): void {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.prefersReducedMotion.set(motionQuery.matches);

    const onMotionChange = (event: MediaQueryListEvent): void => {
      this.prefersReducedMotion.set(event.matches);
    };

    motionQuery.addEventListener('change', onMotionChange);
    this.destroyRef.onDestroy(() => {
      motionQuery.removeEventListener('change', onMotionChange);
    });
  }

  protected selectFilter(category: string): void {
    if (category === this.activeFilter()) return;

    if (this.filterTimerId) {
      clearTimeout(this.filterTimerId);
    }

    if (this.prefersReducedMotion()) {
      this.activeFilter.set(category);
      return;
    }

    this.isFiltering.set(true);
    this.filterTimerId = setTimeout(() => {
      this.activeFilter.set(category);
      this.isFiltering.set(false);
    }, 150);
  }

  protected formatIndex(index: number): string {
    return String(index + 1).padStart(2, '0');
  }

  protected isRevealed(projectId: string): boolean {
    return this.revealedIds().has(projectId);
  }

  protected shouldRenderPreview(project: WorkProject): boolean {
    return Boolean(
      project.previewUrl &&
        !this.prefersReducedMotion() &&
        this.loadedPreviews().has(project.id) &&
        !this.failedPreviews().has(project.id)
    );
  }

  protected isPreviewPlaying(projectId: string): boolean {
    return this.activePreviewId() === projectId && this.readyPreviews().has(projectId);
  }

  protected onCardMouseEnter(project: WorkProject): void {
    if (!this.canPlayHoverPreview() || !project.previewUrl) return;
    if (this.failedPreviews().has(project.id)) return;

    this.activePreviewId.set(project.id);

    if (!this.loadedPreviews().has(project.id)) {
      this.loadedPreviews.update((prev) => new Set(prev).add(project.id));
    }
  }

  protected onCardMouseLeave(project: WorkProject): void {
    if (this.activePreviewId() === project.id) {
      this.activePreviewId.set(null);
    }
  }

  protected onPreviewReady(projectId: string): void {
    if (this.readyPreviews().has(projectId)) return;
    this.readyPreviews.update((prev) => new Set(prev).add(projectId));
  }

  protected onPreviewError(projectId: string): void {
    this.failedPreviews.update((prev) => new Set(prev).add(projectId));
    if (this.activePreviewId() === projectId) {
      this.activePreviewId.set(null);
    }
  }

  protected openProject(project: WorkProject, event: Event): void {
    this.activePreviewId.set(null);
    this.lastTriggerEl = event.currentTarget as HTMLElement;
    this.selectedProjectId.set(project.id);
  }

  protected closeModal(): void {
    this.selectedProjectId.set(null);
    const trigger = this.lastTriggerEl;
    this.lastTriggerEl = null;

    if (trigger) {
      setTimeout(() => trigger.focus(), 0);
    }
  }

  protected showPrevProject(): void {
    const idx = this.selectedIndex();
    if (idx > 0) {
      this.selectedProjectId.set(this.filteredProjects()[idx - 1].id);
    }
  }

  protected showNextProject(): void {
    const idx = this.selectedIndex();
    const list = this.filteredProjects();
    if (idx >= 0 && idx < list.length - 1) {
      this.selectedProjectId.set(list[idx + 1].id);
    }
  }

  private syncPreviewPlayback(
    activeId: string | null,
    videoRefs: readonly ElementRef<HTMLVideoElement>[]
  ): void {
    for (const ref of videoRefs) {
      const video = ref.nativeElement;
      const id = video.dataset['previewId'];
      if (!id) continue;

      if (id === activeId) {
        if (video.readyState >= 2) {
          untracked(() => this.onPreviewReady(id));
        }
        video.defaultMuted = true;
        video.muted = true;
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            // AbortError on quick hover-out is expected; genuine failures fire <video (error)>.
          });
        }
      } else if (!video.paused) {
        video.pause();
      }
    }
  }

  private canPlayHoverPreview(): boolean {
    if (typeof window === 'undefined' || this.prefersReducedMotion()) return false;
    return (
      window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(any-hover: hover) and (any-pointer: fine)').matches
    );
  }
}
