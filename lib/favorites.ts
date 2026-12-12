export const FAVORITES_STORAGE_KEY = "wu-favorites";
export const FAVORITES_EVENT = "wu-favorites";

export function parseFavorites(raw: string | null, knownIds: Iterable<string>): string[] {
    if (!raw) return [];
    try {
        const parsed: unknown = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        const allowed = new Set(knownIds);
        const seen = new Set<string>();
        const ids: string[] = [];
        for (const value of parsed) {
            if (typeof value !== "string" || !allowed.has(value) || seen.has(value)) continue;
            seen.add(value);
            ids.push(value);
        }
        return ids;
    } catch {
        return [];
    }
}

export function toggleFavoriteId(ids: string[], id: string): string[] {
    return ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
}

export function readFavorites(knownIds: Iterable<string>): string[] {
    if (typeof window === "undefined") return [];
    return parseFavorites(window.localStorage.getItem(FAVORITES_STORAGE_KEY), knownIds);
}

export function writeFavorites(ids: string[]): void {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
    window.dispatchEvent(new Event(FAVORITES_EVENT));
}
