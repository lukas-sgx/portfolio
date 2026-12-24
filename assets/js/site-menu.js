const siteNav = document.querySelector('.site-nav');
if (siteNav) {
    const projectPage = document.body.classList.contains('project-page');
    const root = projectPage ? '../' : './';
    const trigger = document.createElement('button');
    trigger.className = 'command-trigger';
    trigger.type = 'button';
    trigger.setAttribute('aria-label', 'Open quick navigation menu');
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-keyshortcuts', 'Control+K Meta+K');
    trigger.setAttribute('aria-controls', 'quick-menu');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.title = 'Quick menu (Ctrl+K or ⌘K)';
    trigger.innerHTML = '<span>Menu</span><kbd>Ctrl K</kbd>';
    siteNav.insertBefore(trigger, siteNav.querySelector('#theme-toggle'));

    const menu = document.createElement('dialog');
    menu.id = 'quick-menu';
    menu.className = 'command-menu';
    menu.setAttribute('aria-labelledby', 'quick-menu-title');
    menu.innerHTML = `
        <div class="command-menu-inner">
            <header class="command-menu-header">
                <div>
                    <p class="command-menu-eyebrow">QUICK NAVIGATION</p>
                    <h2 id="quick-menu-title">Where to?</h2>
                </div>
                <button class="command-menu-close" type="button" aria-label="Close quick menu">×</button>
            </header>
            <label class="command-search">
                <span class="command-search-icon" aria-hidden="true">⌕</span>
                <input type="search" autocomplete="off" placeholder="Search pages and projects…"
                    aria-label="Search pages and projects" aria-describedby="command-menu-help" />
                <kbd>ESC</kbd>
            </label>
            <p class="command-menu-help" id="command-menu-help">Use ↑ ↓ to browse, Enter to open, or Esc to close.</p>
            <section class="command-menu-section" aria-label="Navigation">
                <h3>Navigation</h3>
                <ul>
                    <li><a href="${root}index.html" data-menu-item data-search="home portfolio start"><span
                                class="command-item-index">01</span><span class="command-item-title">Home</span><span
                                class="command-item-arrow" aria-hidden="true">↗</span></a></li>
                    <li><a href="${root}index.html#work" data-menu-item
                            data-search="selected work projects portfolio"><span class="command-item-index">02</span>
                            <span class="command-item-title">Selected work</span><span class="command-item-arrow"
                                aria-hidden="true">↗</span></a></li>
                    <li><a href="${root}index.html#contact" data-menu-item
                            data-search="contact email get in touch"><span class="command-item-index">03</span><span
                                class="command-item-title">Contact</span><span class="command-item-arrow"
                                aria-hidden="true">↗</span></a></li>
                </ul>
            </section>
            <section class="command-menu-section" aria-label="Projects">
                <h3>Projects</h3>
                <ul>
                    <li><a href="${root}projects/borrow.html" data-menu-item
                            data-search="borrow kubernetes go operator platform"><span
                                class="command-item-index">01</span><span
                                class="command-item-title">borrow <small>Kubernetes operator</small></span><span
                                class="command-item-arrow" aria-hidden="true">↗</span></a></li>
                    <li><a href="${root}projects/c-zsh.html" data-menu-item
                            data-search="c_zsh czsh shell unix c"><span class="command-item-index">02</span><span
                                class="command-item-title">C_zsh <small>Unix shell in C</small></span><span
                                class="command-item-arrow" aria-hidden="true">↗</span></a></li>
                    <li><a href="${root}projects/gba-sdk.html" data-menu-item
                            data-search="gba sdk game boy advance python c assembly"><span
                                class="command-item-index">03</span><span class="command-item-title">GBA-SDK
                                <small>Homebrew toolkit</small></span><span class="command-item-arrow"
                                aria-hidden="true">↗</span></a></li>
                </ul>
            </section>
            <section class="command-menu-section command-menu-external" aria-label="External links">
                <h3>Elsewhere</h3>
                <ul>
                    <li><a href="https://github.com/lukas-sgx" target="_blank" rel="noopener noreferrer"
                            data-menu-item data-search="github code repositories"><span
                                class="command-item-index command-mark-github" aria-hidden="true"><svg
                                    viewBox="0 0 24 24"><path fill="currentColor"
                                        d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg></span><span
                                class="command-item-title">GitHub</span><span
                                class="command-item-arrow" aria-hidden="true">↗</span></a></li>
                    <li><a href="https://www.linkedin.com/in/lukas-soigneux/" target="_blank"
                            rel="noopener noreferrer" data-menu-item data-search="linkedin professional profile"><span
                                class="command-item-index command-mark-linkedin" aria-hidden="true">in</span><span
                                class="command-item-title">LinkedIn</span><span class="command-item-arrow"
                                aria-hidden="true">↗</span></a></li>
                    <li><a href="mailto:lukas.soigneux@epitech.eu" data-menu-item
                            data-search="email contact mail"><span
                                class="command-item-index command-mark-email" aria-hidden="true">@</span><span
                                class="command-item-title">Email</span><span class="command-item-arrow"
                                aria-hidden="true">↗</span></a></li>
                </ul>
            </section>
            <p class="command-menu-empty" role="status" hidden>No matching pages. Try another search.</p>
            <footer class="command-menu-footer"><span>Navigate the portfolio</span><span><kbd>CTRL</kbd> + <kbd>K</kbd>
                to open</span></footer>
        </div>`;
    document.body.append(menu);

    const search = menu.querySelector('input[type="search"]');
    const menuItems = [...menu.querySelectorAll('[data-menu-item]')];
    const emptyMessage = menu.querySelector('.command-menu-empty');
    const sections = [...menu.querySelectorAll('.command-menu-section')];

    const closeMenu = () => {
        menu.close();
        trigger.setAttribute('aria-expanded', 'false');
    };

    const filterMenu = () => {
        const query = search.value.trim().toLocaleLowerCase();
        let visibleCount = 0;
        menuItems.forEach((item) => {
            const content = `${item.textContent} ${item.dataset.search}`.toLocaleLowerCase();
            item.parentElement.hidden = !content.includes(query);
            if (!item.parentElement.hidden) visibleCount += 1;
        });
        sections.forEach((section) => {
            section.hidden = !section.querySelector('li:not([hidden]) [data-menu-item]');
        });
        emptyMessage.hidden = visibleCount > 0;
    };

    const openMenu = () => {
        if (!menu.open) menu.showModal();
        trigger.setAttribute('aria-expanded', 'true');
        search.value = '';
        filterMenu();
        search.focus();
    };

    trigger.addEventListener('click', openMenu);
    menu.querySelector('.command-menu-close').addEventListener('click', closeMenu);
    menu.addEventListener('close', () => trigger.setAttribute('aria-expanded', 'false'));
    search.addEventListener('input', filterMenu);
    menu.addEventListener('click', (event) => {
        if (event.target === menu) closeMenu();
    });
    menuItems.forEach((item) => item.addEventListener('click', closeMenu));
    menu.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            event.preventDefault();
            closeMenu();
            return;
        }
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;

        const visibleItems = menuItems.filter((item) => !item.parentElement.hidden);
        if (!visibleItems.length) return;

        event.preventDefault();
        const currentIndex = visibleItems.indexOf(document.activeElement);
        const direction = event.key === 'ArrowDown' ? 1 : -1;
        const nextIndex = currentIndex < 0
            ? (direction > 0 ? 0 : visibleItems.length - 1)
            : (currentIndex + direction + visibleItems.length) % visibleItems.length;
        visibleItems[nextIndex].focus();
    });
    document.addEventListener('keydown', (event) => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            openMenu();
        }
    });
}
