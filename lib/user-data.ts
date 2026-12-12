const BLOCKED_KEYS = new Set(["__proto__", "prototype", "constructor"]);

export function collectLocalStorage(storage: Storage): Record<string, string> {
    const out: Record<string, string> = {};
    for (let i = 0; i < storage.length; i += 1) {
        const key = storage.key(i);
        if (!key || BLOCKED_KEYS.has(key)) continue;
        const value = storage.getItem(key);
        if (value !== null) out[key] = value;
    }
    return out;
}

export function applyLocalStorage(storage: Storage, data: unknown): number {
    if (!data || typeof data !== "object" || Array.isArray(data)) {
        throw new Error("Invalid backup");
    }
    let count = 0;
    for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
        if (!key || BLOCKED_KEYS.has(key) || typeof value !== "string") continue;
        storage.setItem(key, value);
        count += 1;
    }
    if (count < 1) throw new Error("Invalid backup");
    return count;
}

export function exportLocalDataFilename(now = new Date()): string {
    return `web-utils-data-${now.toISOString().slice(0, 10)}.json`;
}
