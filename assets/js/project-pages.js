const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets = document.querySelectorAll([
    '.hero-art .art-block',
    '.editorial-overview > *',
    '.project-card',
    '.project-hero-copy > *',
    '.project-visual',
    '.project-section-heading',
    '.project-feature',
    '.project-outro-inner > *'
].join(','));
const progress = document.querySelector('.reading-progress');

if (!reducedMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('motion-ready');
    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('motion-visible');
            currentObserver.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

    revealTargets.forEach((element, index) => {
        element.classList.add('motion-reveal');
        element.style.setProperty('--motion-delay', `${Math.min(index % 6, 4) * 65}ms`);
        observer.observe(element);
    });
} else {
    revealTargets.forEach((element) => element.classList.add('motion-visible'));
}

if (progress) {
    let updateQueued = false;
    const updateProgress = () => {
        if (updateQueued) return;
        updateQueued = true;
        window.requestAnimationFrame(() => {
            const scrollable = document.documentElement.scrollHeight - window.innerHeight;
            const position = scrollable > 0 ? window.scrollY / scrollable : 0;
            progress.style.transform = `scaleX(${Math.min(1, Math.max(0, position))})`;
            updateQueued = false;
        });
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();
}

