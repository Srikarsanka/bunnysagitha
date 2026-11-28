document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    initHeaderNavigation();
    initMobileDrawer();
    initHeroParallax(prefersReducedMotion);
    const modalApi = initVideoModal();
    initSearchOverlay(modalApi);
    initFilterButtons();
    initStatCounters(prefersReducedMotion);
    initScrollReveal(prefersReducedMotion);
});

/**
 * Updates sticky header backdrop and active nav link based on scroll position.
 */
function initHeaderNavigation() {
    const header = document.getElementById('mainHeader');
    const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
    const sections = Array.from(document.querySelectorAll('section[id]'));

    const syncHeaderState = () => {
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 24);
        }
        if (
            navLinks.length &&
            window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8
        ) {
            navLinks.forEach((link) => {
                link.classList.toggle('active', link.getAttribute('href') === '#contact');
            });
        }
    };

    syncHeaderState();
    window.addEventListener('scroll', syncHeaderState, { passive: true });

    if (!sections.length || !navLinks.length) return;

    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const activeId = `#${entry.target.id}`;
                navLinks.forEach((link) => {
                    link.classList.toggle('active', link.getAttribute('href') === activeId);
                });
            });
        },
        { rootMargin: '-40% 0px -50% 0px' }
    );

    sections.forEach((section) => sectionObserver.observe(section));
}

/**
 * Handles the responsive mobile navigation drawer open/close lifecycle.
 */
function initMobileDrawer() {
    const menuToggle = document.getElementById('menuToggle');
    const drawer = document.getElementById('mobileNavDrawer');
    const closeBtn = document.getElementById('mobileNavClose');
    const drawerLinks = document.querySelectorAll('.mobile-nav-link');

    if (!menuToggle || !drawer) return;

    const setDrawerOpen = (isOpen) => {
        drawer.classList.toggle('open', isOpen);
        drawer.setAttribute('aria-hidden', String(!isOpen));
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    menuToggle.addEventListener('click', () => setDrawerOpen(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawerOpen(false));
    drawerLinks.forEach((link) => link.addEventListener('click', () => setDrawerOpen(false)));

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && drawer.classList.contains('open')) {
            setDrawerOpen(false);
        }
    });
}

/**
 * Applies smooth mouse-driven parallax offsets to hero orbit elements.
 * Uses CSS `translate` so keyframe `transform` animations continue smoothly.
 */
function initHeroParallax(prefersReducedMotion) {
    if (prefersReducedMotion) return;

    const heroSection = document.getElementById('hero');
    const heroVisual = document.getElementById('heroVisual');
    if (!heroSection || !heroVisual) return;

    const avatars = Array.from(heroSection.querySelectorAll('.avatar'));
    const uiIcons = Array.from(heroSection.querySelectorAll('.floating-ui-icon'));
    const glassCard = heroSection.querySelector('.glass-card');

    heroSection.addEventListener('mousemove', (event) => {
        const rect = heroSection.getBoundingClientRect();
        const normX = (event.clientX - rect.left) / rect.width - 0.5;
        const normY = (event.clientY - rect.top) / rect.height - 0.5;
        const baseX = -normX * 18;
        const baseY = -normY * 18;

        heroVisual.style.translate = `${baseX.toFixed(1)}px ${baseY.toFixed(1)}px`;

        avatars.forEach((avatar, idx) => {
            const factor = (idx + 1) * 0.55;
            avatar.style.translate = `${(baseX * factor).toFixed(1)}px ${(baseY * factor).toFixed(1)}px`;
        });

        uiIcons.forEach((icon, idx) => {
            const factor = (idx + 1.5) * 0.45;
            icon.style.translate = `${(baseX * factor).toFixed(1)}px ${(baseY * factor).toFixed(1)}px`;
        });

        if (glassCard) {
            glassCard.style.translate = `${(baseX * 1.1).toFixed(1)}px ${(baseY * 1.1).toFixed(1)}px`;
        }
    });

    heroSection.addEventListener('mouseleave', () => {
        heroVisual.style.translate = '0px 0px';
        [...avatars, ...uiIcons, glassCard].filter(Boolean).forEach((el) => {
            el.style.translate = '0px 0px';
        });
    });
}

/**
 * Extracts normalized video metadata from a Trending or ISCL video card.
 */
function extractCardMetadata(card) {
    const titleEl = card.querySelector('.card-info h3, .iscl-card-info h3');
    const title = titleEl ? titleEl.textContent.trim() : 'Cinematic Edit';

    let statsText = '';
    const statSpans = Array.from(card.querySelectorAll('.card-stats span'));
    if (statSpans.length) {
        statsText = statSpans.map((span) => span.textContent.trim()).join('  •  ');
    } else {
        const subtitleEl = card.querySelector('.iscl-card-info p');
        statsText = subtitleEl ? subtitleEl.textContent.trim() : '';
    }

    return {
        title,
        stats: statsText,
        category: card.dataset.category || 'iscl',
        videoType: card.dataset.videoType || 'youtube',
        videoSrc: card.dataset.videoSrc || '',
    };
}

/**
 * Sets up the global video modal supporting YouTube embeds and MP4 playback.
 */
function initVideoModal() {
    const modal = document.getElementById('videoModal');
    const backdrop = modal ? modal.querySelector('.modal-backdrop') : null;
    const closeBtn = modal ? modal.querySelector('.close-modal') : null;
    const container = document.getElementById('modalVideoContainer');
    const titleEl = document.getElementById('modalVideoTitle');
    const statsEl = document.getElementById('modalVideoStats');

    if (!modal || !container || !titleEl || !statsEl) {
        return { open: () => {}, close: () => {} };
    }

    const createMediaElement = (videoType, videoSrc, title) => {
        if (videoType === 'video') {
            const video = document.createElement('video');
            video.controls = true;
            video.autoplay = true;
            video.playsInline = true;

            const source = document.createElement('source');
            source.src = videoSrc;
            source.type = 'video/mp4';
            video.appendChild(source);
            return video;
        }

        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(videoSrc)}?autoplay=1&rel=0`;
        iframe.title = title;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        return iframe;
    };

    const open = ({ title, stats, videoType, videoSrc }) => {
        titleEl.textContent = title;
        statsEl.textContent = stats;
        container.replaceChildren(createMediaElement(videoType, videoSrc, title));

        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    };

    const close = () => {
        modal.classList.remove('open');
        container.replaceChildren();
        document.body.style.overflow = '';
    };

    const videoCards = Array.from(document.querySelectorAll('.video-card'));
    videoCards.forEach((card) => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');

        const activateCard = () => open(extractCardMetadata(card));
        card.addEventListener('click', activateCard);
        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                activateCard();
            }
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (backdrop) backdrop.addEventListener('click', close);

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('open')) {
            close();
        }
    });

    return { open, close };
}

/**
 * Indexes all video cards and powers the header search overlay.
 */
function initSearchOverlay(modalApi) {
    const toggleBtn = document.getElementById('searchToggle');
    const overlay = document.getElementById('searchOverlay');
    const closeBtn = document.getElementById('searchClose');
    const input = document.getElementById('videoSearchInput');
    const resultsBox = document.getElementById('searchResults');

    if (!toggleBtn || !overlay || !input || !resultsBox) return;

    const catalog = Array.from(document.querySelectorAll('.video-card')).map(extractCardMetadata);

    const renderResults = (query) => {
        const normalized = query.trim().toLowerCase();
        const matches = catalog.filter((item) => {
            if (!normalized) return true;
            return (
                item.title.toLowerCase().includes(normalized) ||
                item.category.toLowerCase().includes(normalized) ||
                item.stats.toLowerCase().includes(normalized)
            );
        });

        resultsBox.replaceChildren();

        if (!matches.length) {
            const empty = document.createElement('p');
            empty.className = 'search-empty';
            empty.textContent = 'No matching edits found.';
            resultsBox.appendChild(empty);
            return;
        }

        matches.forEach((item) => {
            const row = document.createElement('button');
            row.type = 'button';
            row.className = 'search-result-item';

            const meta = document.createElement('div');
            meta.className = 'search-result-meta';
            const title = document.createElement('span');
            title.textContent = item.title;
            const sub = document.createElement('small');
            sub.textContent = item.stats || item.category;
            meta.append(title, sub);

            const badge = document.createElement('span');
            badge.className = 'search-result-badge';
            badge.textContent = item.videoType === 'video' ? 'ISCL Reel' : item.category;

            row.append(meta, badge);
            row.addEventListener('click', () => {
                setOverlayOpen(false);
                modalApi.open(item);
            });
            resultsBox.appendChild(row);
        });
    };

    const setOverlayOpen = (isOpen) => {
        overlay.classList.toggle('open', isOpen);
        overlay.setAttribute('aria-hidden', String(!isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';

        if (isOpen) {
            renderResults(input.value);
            window.setTimeout(() => input.focus(), 50);
        }
    };

    toggleBtn.addEventListener('click', () => setOverlayOpen(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setOverlayOpen(false));
    overlay.addEventListener('click', (event) => {
        if (event.target === overlay) setOverlayOpen(false);
    });
    input.addEventListener('input', (event) => renderResults(event.target.value));

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && overlay.classList.contains('open')) {
            setOverlayOpen(false);
        }
    });
}

/**
 * Supports category filtering if filter buttons are enabled in the Trending section.
 */
function initFilterButtons() {
    const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
    const trendingCards = Array.from(document.querySelectorAll('.video-grid .video-card'));

    if (!filterBtns.length || !trendingCards.length) return;

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.dataset.filter || 'all';
            trendingCards.forEach((card) => {
                const matches = filterValue === 'all' || card.dataset.category === filterValue;
                card.style.display = matches ? '' : 'none';
            });
        });
    });
}

/**
 * Animates ISCL numeric counters smoothly when they scroll into view.
 */
function initStatCounters(prefersReducedMotion) {
    const statNumbers = Array.from(document.querySelectorAll('.stat-number[data-target]'));
    if (!statNumbers.length) return;

    const animateCounter = (el) => {
        const target = Number(el.dataset.target) || 0;
        if (prefersReducedMotion) {
            el.textContent = String(target);
            return;
        }

        const duration = 1200;
        const start = performance.now();

        const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = String(Math.round(eased * target));
            if (progress < 1) {
                requestAnimationFrame(tick);
            }
        };

        requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            });
        },
        { threshold: 0.35 }
    );

    statNumbers.forEach((el) => observer.observe(el));
}

/**
 * Reveals sections and cards smoothly as the user scrolls down the page.
 */
function initScrollReveal(prefersReducedMotion) {
    const targets = Array.from(
        document.querySelectorAll('.section-header, .video-card, .iscl-info, .skill-card, .contact-content')
    );
    if (!targets.length || prefersReducedMotion) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                el.classList.add('visible');
                observer.unobserve(el);
                window.setTimeout(() => {
                    el.classList.remove('reveal-hidden', 'visible');
                }, 800);
            });
        },
        { threshold: 0.12 }
    );

    targets.forEach((el) => {
        el.classList.add('reveal-hidden');
        observer.observe(el);
    });
}
