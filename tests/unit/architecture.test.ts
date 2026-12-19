import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();

function walkTs(dir: string, out: string[] = []): string[] {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, ent.name);
        if (ent.isDirectory()) walkTs(full, out);
        else if (/\.(ts|tsx)$/.test(ent.name)) out.push(full);
    }
    return out;
}

function rel(p: string): string {
    return path.relative(ROOT, p).replace(/\\/g, "/");
}

describe("project architecture boundaries", () => {
    it("keeps lib/ free of React, hooks, components/, and app/ imports", () => {
        const violations: string[] = [];
        for (const file of walkTs(path.join(ROOT, "lib"))) {
            const r = rel(file);
            if (r === "lib/seo/tool-seo.tsx") continue; // Next.js metadata/JSON-LD helper (import type ReactNode only)
            const src = fs.readFileSync(file, "utf8");
            if (/^\s*import\b[^\n]*\bfrom\s+["'](?:react|react-dom)["']/m.test(src)) {
                violations.push(`${r}: imports react/react-dom`);
            }
            if (/^\s*import\b[^\n]*\bfrom\s+["']@\/(?:components|app|hooks)\//m.test(src)) {
                violations.push(`${r}: imports components/, app/, or hooks/`);
            }
        }
        expect(violations).toEqual([]);
    });

    it("keeps components/ and hooks/ free of app/ imports", () => {
        const violations: string[] = [];
        for (const dir of ["components", "hooks"]) {
            for (const file of walkTs(path.join(ROOT, dir))) {
                const src = fs.readFileSync(file, "utf8");
                if (/^\s*import\b[^\n]*\bfrom\s+["']@\/app\//m.test(src)) {
                    violations.push(`${rel(file)}: imports @/app/`);
                }
            }
        }
        expect(violations).toEqual([]);
    });

    it("keeps app/ tool routes consistent with page.tsx and layout.tsx", () => {
        const appDir = path.join(ROOT, "app");
        const allowedWithoutPage = new Set(["og"]);
        const allowedWithoutLayout = new Set(["og"]);
        const missingPage: string[] = [];
        const missingLayout: string[] = [];

        for (const ent of fs.readdirSync(appDir, { withFileTypes: true })) {
            if (!ent.isDirectory() || ent.name.startsWith("[") || ent.name.startsWith("_")) continue;
            const files = fs.readdirSync(path.join(appDir, ent.name));
            if (!allowedWithoutPage.has(ent.name) && !files.includes("page.tsx")) {
                missingPage.push(ent.name);
            }
            if (!allowedWithoutLayout.has(ent.name) && !files.includes("layout.tsx")) {
                missingLayout.push(ent.name);
            }
        }

        expect(missingPage).toEqual([]);
        expect(missingLayout).toEqual([]);
    });

    it("keeps lib/catalog/ domain modules focused and under 500 lines", () => {
        const routerLines = fs.readFileSync(path.join(ROOT, "lib/catalog/ops.ts"), "utf8").split(/\r?\n/).length;
        expect(routerLines).toBeLessThanOrEqual(100);
        const catalogDir = path.join(ROOT, "lib/catalog");
        const oversized: string[] = [];
        for (const file of walkTs(catalogDir)) {
            const lines = fs.readFileSync(file, "utf8").split(/\r?\n/).length;
            if (lines > 500) {
                oversized.push(`${rel(file)} (${lines} lines)`);
            }
        }
        expect(oversized).toEqual([]);
    });
});
