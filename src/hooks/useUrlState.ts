import { useCallback, useMemo, useSyncExternalStore } from 'react';

/**
 * Query-string state shared through the URL.
 *
 * - Reading subscribes to `popstate` (back/forward) and to our own change event,
 *   so every component using a key re-renders when it changes.
 * - Writing uses `pushState` by default (a new history entry, so Back undoes it)
 *   or `replaceState` for fine-grained changes that shouldn't pile up history.
 */

const CHANGE_EVENT = 'urlstatechange';

type Updates = Record<string, string | null | undefined>;
type Options = { replace?: boolean };

function subscribe(onChange: () => void) {
    window.addEventListener('popstate', onChange);
    window.addEventListener(CHANGE_EVENT, onChange);
    return () => {
        window.removeEventListener('popstate', onChange);
        window.removeEventListener(CHANGE_EVENT, onChange);
    };
}

const getSnapshot = () => window.location.search;
const getServerSnapshot = () => '';

export function setUrlState(updates: Updates, { replace = false }: Options = {}) {
    const params = new URLSearchParams(window.location.search);
    for (const [key, value] of Object.entries(updates)) {
        if (value === null || value === undefined || value === '') params.delete(key);
        else params.set(key, value);
    }
    const query = params.toString();
    const url = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`;
    if (url === `${window.location.pathname}${window.location.search}${window.location.hash}`)
        return;

    window.history[replace ? 'replaceState' : 'pushState'](window.history.state, '', url);
    window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useUrlState() {
    const search = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
    const params = useMemo(() => new URLSearchParams(search), [search]);
    const set = useCallback(
        (updates: Updates, options?: Options) => setUrlState(updates, options),
        [],
    );
    return [params, set] as const;
}
