const themeButton = document.querySelector('#theme-toggle');
if (themeButton) {
    const currentTheme = document.documentElement.dataset.theme;
    themeButton.setAttribute('aria-pressed', String(currentTheme === 'dark'));
    themeButton.setAttribute('aria-label', `Switch to ${currentTheme === 'dark' ? 'light' : 'dark'} mode`);
    themeButton.title = `Switch to ${currentTheme === 'dark' ? 'light' : 'dark'} mode`;
    themeButton.addEventListener('click', () => {
        const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = nextTheme;
        localStorage.setItem('theme', nextTheme);
        themeButton.setAttribute('aria-pressed', String(nextTheme === 'dark'));
        themeButton.setAttribute('aria-label', `Switch to ${nextTheme === 'dark' ? 'light' : 'dark'} mode`);
        themeButton.title = `Switch to ${nextTheme === 'dark' ? 'light' : 'dark'} mode`;
    });
}

if (window.gsap && window.ScrollTrigger && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.registerPlugin(ScrollTrigger);

    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    intro.from('.site-header', { y: -18, autoAlpha: 0, duration: 0.55 })
        .from('.project-hero-copy > *', { y: 24, autoAlpha: 0, duration: 0.65, stagger: 0.1 }, '-=0.2')
        .from('.project-visual', { clipPath: 'inset(8% 8% 8% 8%)', autoAlpha: 0, duration: 0.9 }, '-=0.55')
        .from('.borrow-diagram-node, .terminal-screen > p', {
            y: 12,
            autoAlpha: 0,
            duration: 0.4,
            stagger: 0.12
        }, '-=0.45');

    if (document.querySelector('.gba-project-visual')) {
        intro.from('.gba-project-visual .handheld', {
            rotation: -9,
            scale: 0.82,
            autoAlpha: 0,
            duration: 0.75
        }, '-=0.35').from('.gba-project-visual .pixel', {
            scale: 0,
            transformOrigin: 'center',
            duration: 0.25,
            stagger: 0.06
        }, '-=0.3');

        gsap.to('.gba-project-visual .pixel-player', {
            y: -4,
            duration: 0.38,
            ease: 'steps(2)',
            repeat: -1,
            yoyo: true
        });
    }

    gsap.to('.reading-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25
        }
    });

    gsap.utils.toArray('.project-section-heading, .project-feature').forEach((element) => {
        gsap.from(element, {
            y: 30,
            autoAlpha: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: element,
                start: 'top 88%',
                once: true
            }
        });
    });
}
