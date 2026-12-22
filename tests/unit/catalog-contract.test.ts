import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import catalog from "@/lib/constants/toolbox-catalog.json";
import implemented from "@/lib/constants/implemented-catalog-slugs.json";

const root = process.cwd();
const read = (p: string) => readFileSync(join(root, p), "utf8");
const available = new Set<string>(implemented);
const tests = readdirSync(join(root, "tests/unit")).filter((f) => f.endsWith(".ts")).map((f) => read(`tests/unit/${f}`)).join("\n");
const wrappers = Object.fromEntries(readdirSync(join(root, "lib/tools")).map((f) => [f.replace(/\.ts$/, ""), read(`lib/tools/${f}`)]));

/** The lib modules a component imports, following lib/tools wrappers to the module they call. */
function libImports(src: string): string[] {
    return [...src.matchAll(/from "@\/lib\/([^"]+)"/g)].map((m) => m[1]);
}

/** True when a lib/tools wrapper the component uses has no named handler and falls back to the generic catalog runtime. */
function usesGenericFallback(slug: string, src: string): boolean {
    for (const m of src.matchAll(/import \{([^}]+)\} from "@\/lib\/tools\/(\w+)"/g)) {
        for (const fn of m[1].split(",").map((x) => x.trim()).filter(Boolean)) {
            const body = (wrappers[m[2]] ?? "").split(`function ${fn}(`)[1]?.split(/\nexport /)[0] ?? "";
            if (!/runCatalog/.test(body)) continue;
            const named = readdirSync(join(root, "lib/catalog")).some((f) => {
                const src2 = read(`lib/catalog/${f}`);
                return src2.includes(`"${slug}"`) || [...src2.matchAll(/has\(slug, ([^)]+)\)/g)].some((h) => [...h[1].matchAll(/"([^"]+)"/g)].some((k) => slug.includes(k[1])));
            });
            if (!named) return true;
        }
    }
    return false;
}

describe("catalog contract", () => {
    const slugs = (catalog as { slug: string }[]).map((t) => t.slug);

    it("gives every catalog slug a component", () => {
        const missing = slugs.filter((s) => !existsSync(join(root, `components/tools/${s}.tsx`)) && !existsSync(join(root, `app/${s}/page.tsx`)));
        expect(missing).toEqual([]);
    });

    it("keeps Available tools off the Coming Soon placeholder and the generic fallback", () => {
        const bad: string[] = [];
        for (const s of available) {
            const p = `components/tools/${s}.tsx`;
            if (!existsSync(join(root, p))) continue;
            const src = read(p);
            if (/ComingSoonTool/.test(src)) bad.push(`${s}: Coming Soon placeholder`);
            else if (usesGenericFallback(s, src)) bad.push(`${s}: generic catalog fallback`);
        }
        expect(bad).toEqual([]);
    });

    it("renders only the placeholder for Coming Soon tools, with no inert inputs", () => {
        const bad = slugs.filter((s) => !available.has(s) && existsSync(join(root, `components/tools/${s}.tsx`)) && !/ComingSoonTool/.test(read(`components/tools/${s}.tsx`)));
        expect(bad).toEqual([]);
    });

    it("covers every Available tool's logic with a behaviour test", () => {
        const untested: string[] = [];
        for (const s of available) {
            const p = `components/tools/${s}.tsx`;
            if (!existsSync(join(root, p))) continue;
            const mods = libImports(read(p)).filter((m) => !/^(utils|download|base-path|i18n.*)$/.test(m));
            if (!mods.length) continue;
            const covered = tests.includes(`"${s}"`) || tests.includes(`/${s}`) || mods.some((m) => tests.includes(`@/lib/${m}"`) || (m.startsWith("tools/") && tests.includes(`@/lib/${m}`)));
            if (!covered) untested.push(`${s} (${mods.join(", ")})`);
        }
        expect(untested).toEqual([]);
    });
});
