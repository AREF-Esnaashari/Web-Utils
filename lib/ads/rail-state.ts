/**
 * Whether a tool page's right-hand rail ad is on screen. While it is, the
 * floating bottom-right banner stays hidden so a page never shows two
 * Adsterra ads at once. Counts rails, since a page could mount more than one.
 */
let showing = 0;
const listeners = new Set<() => void>();

export function setRailShowing(on: boolean): void {
    showing = Math.max(0, showing + (on ? 1 : -1));
    for (const listener of listeners) listener();
}

export function isRailShowing(): boolean {
    return showing > 0;
}

export function subscribeRail(listener: () => void): () => void {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}
