import { describe, expect, it } from "vitest";
import { applyLocalStorage, collectLocalStorage, exportLocalDataFilename } from "@/lib/user-data";

class MemoryStorage implements Storage {
    private data = new Map<string, string>();
    get length() {
        return this.data.size;
    }
    clear() {
        this.data.clear();
    }
    getItem(key: string) {
        return this.data.has(key) ? this.data.get(key)! : null;
    }
    key(index: number) {
        return [...this.data.keys()][index] ?? null;
    }
    removeItem(key: string) {
        this.data.delete(key);
    }
    setItem(key: string, value: string) {
        this.data.set(key, value);
    }
}

describe("user data backup", () => {
    it("round-trips localStorage values", () => {
        const storage = new MemoryStorage();
        storage.setItem("wu-favorites", '["editor"]');
        storage.setItem("locale", "es");
        const snapshot = collectLocalStorage(storage);
        expect(snapshot).toEqual({ "wu-favorites": '["editor"]', locale: "es" });

        const next = new MemoryStorage();
        expect(applyLocalStorage(next, snapshot)).toBe(2);
        expect(next.getItem("wu-favorites")).toBe('["editor"]');
        expect(next.getItem("locale")).toBe("es");
    });

    it("rejects invalid backups and prototype keys", () => {
        const storage = new MemoryStorage();
        expect(() => applyLocalStorage(storage, [])).toThrow(/Invalid backup/);
        expect(() => applyLocalStorage(storage, { __proto__: "x" })).toThrow(/Invalid backup/);
        expect(() => applyLocalStorage(storage, { editorFontSize: 14 })).toThrow(/Invalid backup/);
    });

    it("names the export file with the date", () => {
        expect(exportLocalDataFilename(new Date("2026-12-12T12:00:00.000Z"))).toBe("web-utils-data-2026-12-12.json");
    });
});
