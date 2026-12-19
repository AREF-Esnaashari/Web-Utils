import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { LOCALES } from "@/lib/i18n";
import { INDEXABLE_PATHS } from "@/lib/i18n/locale-url";

const DIR = join(process.cwd(), "lang");
const read = (id: string) => JSON.parse(readFileSync(join(DIR, `${id}.json`), "utf8"));

function keys(node: unknown, prefix = ""): string[] {
    if (typeof node !== "object" || node === null) return [prefix];
    return Object.entries(node).flatMap(([key, child]) => keys(child, prefix ? `${prefix}.${key}` : key));
}

describe("lang/*.json", () => {
    const en = read("en");
    const enKeys = keys(en.messages).sort();

    it("has exactly one file per supported language", () => {
        const files = readdirSync(DIR).filter((name) => name.endsWith(".json")).map((name) => name.replace(/\.json$/, "")).sort();
        expect(files).toEqual(LOCALES.map((locale) => locale.id).sort());
    });

    it.each(LOCALES.map((locale) => locale.id))("%s has every UI message key that en has, and no others", (id) => {
        const file = read(id);
        expect(keys(file.messages).sort()).toEqual(enKeys);
        for (const key of keys(file.messages)) {
            const value = key.split(".").reduce((node: Record<string, unknown>, part) => node[part] as Record<string, unknown>, file.messages);
            expect(typeof value, `${id}: ${key}`).toBe("string");
        }
    });

    it.each(LOCALES.map((locale) => locale.id))("%s has well-formed tool names and page entries", (id) => {
        const file = read(id);
        for (const map of [file.toolNames, file.toolWords]) {
            for (const value of Object.values(map)) expect(typeof value).toBe("string");
        }
        for (const [path, entry] of Object.entries(file.pages as Record<string, { title: string; description: string }>)) {
            expect(path.startsWith("/"), `${id}: ${path}`).toBe(true);
            expect(entry.title.length, `${id} ${path} title`).toBeGreaterThan(0);
            expect(entry.description.length, `${id} ${path} description`).toBeGreaterThan(0);
        }
    });

    it("has an English title and description for every indexed page", () => {
        for (const path of INDEXABLE_PATHS) expect(en.pages[path]?.title, path).toBeTruthy();
    });
});
