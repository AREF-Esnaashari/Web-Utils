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

// Several checks scan the same ~2,000 source files; read each one once.
const sourceCache = new Map<string, string>();
function readSource(full: string): string {
    let src = sourceCache.get(full);
    if (src === undefined) {
        src = fs.readFileSync(full, "utf8");
        sourceCache.set(full, src);
    }
    return src;
}

// Whole-tree scans are I/O bound and slow down when the suite runs in parallel.
describe("project architecture boundaries", { timeout: 30_000 }, () => {
    it("keeps lib/ free of React, hooks, components/, and app/ imports", () => {
        const violations: string[] = [];
        for (const file of walkTs(path.join(ROOT, "lib"))) {
            const r = rel(file);
            if (r === "lib/seo/tool-seo.tsx") continue; // Next.js metadata/JSON-LD helper (import type ReactNode only)
            const src = readSource(file);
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
                const src = readSource(file);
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

    it("names source files and folders in kebab-case (docs/STRUCTURE.md)", () => {
        // Next.js route segments may be [dynamic], [[...catchAll]] or _private.
        const segment = /^(?:_?[a-z0-9]+(?:-[a-z0-9]+)*|\[\[?(?:\.\.\.)?[a-z]+\]\]?)$/;
        const file = /^[a-z0-9]+(?:-[a-z0-9]+)*(?:\.[a-z0-9]+(?:-[a-z0-9]+)*)*\.(?:ts|tsx)$/;
        const violations: string[] = [];
        for (const dir of ["app", "components", "hooks", "lib"]) {
            for (const full of walkTs(path.join(ROOT, dir))) {
                const parts = rel(full).split("/");
                const name = parts.pop()!;
                if (!file.test(name)) violations.push(rel(full));
                for (const p of parts.slice(1)) {
                    if (!segment.test(p)) violations.push(`${rel(full)} (folder "${p}")`);
                }
            }
        }
        expect([...new Set(violations)]).toEqual([]);
    });

    it("has no vague catch-all folders in components/", () => {
        const vague = ["common", "shared", "misc", "helpers", "utils"];
        const present = fs
            .readdirSync(path.join(ROOT, "components"), { withFileTypes: true })
            .filter((e) => e.isDirectory() && vague.includes(e.name))
            .map((e) => e.name);
        expect(present).toEqual([]);
    });

    it("keeps components/tools/ flat, one file per route, used only by that route", () => {
        const toolsDir = path.join(ROOT, "components/tools");
        const problems: string[] = [];
        for (const ent of fs.readdirSync(toolsDir, { withFileTypes: true })) {
            if (ent.isDirectory()) {
                problems.push(`components/tools/${ent.name}/ is a folder`);
                continue;
            }
            const slug = ent.name.replace(/\.tsx?$/, "");
            if (!fs.existsSync(path.join(ROOT, "app", slug, "page.tsx"))) {
                problems.push(`components/tools/${ent.name} has no app/${slug}/page.tsx`);
            }
        }
        const importer = /from\s+["']@\/components\/tools\/([^"']+)["']/g;
        for (const dir of ["app", "components", "hooks", "lib"]) {
            for (const full of walkTs(path.join(ROOT, dir))) {
                const r = rel(full);
                for (const m of readSource(full).matchAll(importer)) {
                    if (r !== `app/${m[1]}/page.tsx`) problems.push(`${r} imports components/tools/${m[1]}`);
                }
            }
        }
        expect(problems).toEqual([]);
    });

    it("has no re-export-only shim or barrel files", () => {
        const allowed = new Set<string>([]);
        const shims: string[] = [];
        for (const dir of ["app", "components", "hooks", "lib"]) {
            for (const full of walkTs(path.join(ROOT, dir))) {
                const r = rel(full);
                if (allowed.has(r) || r.endsWith(".d.ts")) continue;
                const code = readSource(full)
                    .replace(/\/\*[\s\S]*?\*\//g, "")
                    .split(/\r?\n/)
                    .map((l) => l.replace(/\/\/.*$/, "").trim())
                    .filter(Boolean);
                if (code.length > 0 && code.every((l) => /^export\s+(?:\*|\{[^}]*\}|type\s+\{[^}]*\})\s+from\s+["'][^"']+["'];?$/.test(l))) {
                    shims.push(r);
                }
            }
        }
        expect(shims).toEqual([]);
    });

    it("keeps lib/catalog/ domain modules focused and under 500 lines", () => {
        const routerLines = fs.readFileSync(path.join(ROOT, "lib/catalog/ops.ts"), "utf8").split(/\r?\n/).length;
        expect(routerLines).toBeLessThanOrEqual(100);
        const catalogDir = path.join(ROOT, "lib/catalog");
        const oversized: string[] = [];
        for (const file of walkTs(catalogDir)) {
            const lines = readSource(file).split(/\r?\n/).length;
            if (lines > 500) {
                oversized.push(`${rel(file)} (${lines} lines)`);
            }
        }
        expect(oversized).toEqual([]);
    });
});
