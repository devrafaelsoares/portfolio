import { useEffect, useState } from 'react';

/**
 * Returns the id of the section crossing a thin band near the top third of
 * the viewport — the one the reader is actually on.
 */
export function useActiveSection(ids: string[]) {
    const [active, setActive] = useState(ids[0]);
    const key = ids.join('|');

    useEffect(() => {
        const sections = key
            .split('|')
            .map(id => document.getElementById(id))
            .filter((el): el is HTMLElement => Boolean(el));

        const observer = new IntersectionObserver(
            entries => {
                const visible = entries.filter(e => e.isIntersecting);
                if (visible.length) setActive(visible[0].target.id);
            },
            { rootMargin: '-30% 0px -65% 0px' },
        );

        sections.forEach(s => observer.observe(s));
        return () => observer.disconnect();
    }, [key]);

    return active;
}
