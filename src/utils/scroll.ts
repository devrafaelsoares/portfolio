/**
 * Smooth-scrolls to a section using the browser's native scrolling, so it is
 * interruptible and honours `scroll-padding-top` (fixed header) from CSS.
 * Keeps the section in the URL hash without adding history entries.
 */
export function scrollToSection(id: string) {
    const target = document.getElementById(id);
    if (!target) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTop = id === 'apresentation';

    if (isTop) window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });

    const { pathname, search } = window.location;
    window.history.replaceState(
        window.history.state,
        '',
        `${pathname}${search}${isTop ? '' : `#${id}`}`,
    );
}
