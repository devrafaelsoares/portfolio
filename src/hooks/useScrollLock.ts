import { useEffect } from 'react';

/**
 * Locks page scroll while `active` is true, iOS Safari included
 * (`overflow: hidden` alone doesn't stop it there). Counts nested locks,
 * so the menu and a dialog can both lock without fighting.
 */

let locks = 0;
let savedY = 0;

function lock() {
    if (locks++ > 0) return;
    savedY = window.scrollY;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    Object.assign(document.body.style, {
        position: 'fixed',
        top: `-${savedY}px`,
        left: '0',
        right: '0',
        paddingRight: scrollbar ? `${scrollbar}px` : '',
    });
}

function unlock() {
    if (--locks > 0) return;
    Object.assign(document.body.style, {
        position: '',
        top: '',
        left: '',
        right: '',
        paddingRight: '',
    });
    // Jump back instantly, even though `html` has smooth scrolling on
    const html = document.documentElement;
    const previous = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, savedY);
    html.style.scrollBehavior = previous;
}

export function useScrollLock(active: boolean) {
    useEffect(() => {
        if (!active) return;
        lock();
        return unlock;
    }, [active]);
}
