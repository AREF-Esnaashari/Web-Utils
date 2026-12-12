import { mkdirSync, mkdtempSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
    CLOUDFLARE_FREE_ASSET_LIMIT,
    countFiles,
    pruneExportAssets,
    shouldPruneExportAsset,
} from "../../scripts/prune-export-assets.mjs";

describe("prune-export-assets", () => {
    it("drops only the fat Next.js 16 segment duplicates", () => {
        expect(shouldPruneExportAsset("__next._full.txt")).toBe(true);
        expect(shouldPruneExportAsset("__next._head.txt")).toBe(true);
        expect(shouldPruneExportAsset("__next._index.txt")).toBe(true);
        expect(shouldPruneExportAsset("__next._tree.txt")).toBe(false);
        expect(shouldPruneExportAsset("__PAGE__.txt")).toBe(false);
        expect(shouldPruneExportAsset("bmi-calculator.txt")).toBe(false);
        expect(shouldPruneExportAsset("bmi-calculator.html")).toBe(false);
        expect(shouldPruneExportAsset("_next")).toBe(false);
    });

    it("keeps HTML, route payloads, tree files, and _next/static", () => {
        const root = mkdtempSync(join(tmpdir(), "wu-prune-"));
        try {
            mkdirSync(join(root, "_next", "static", "chunks"), { recursive: true });
            writeFileSync(join(root, "_next", "static", "chunks", "main.js"), "js");
            writeFileSync(join(root, "bmi-calculator.html"), "<html></html>");
            writeFileSync(join(root, "bmi-calculator.txt"), "rsc");
            mkdirSync(join(root, "bmi-calculator", "__next.bmi-calculator"), { recursive: true });
            writeFileSync(join(root, "bmi-calculator", "__next._full.txt"), "full");
            writeFileSync(join(root, "bmi-calculator", "__next._head.txt"), "head");
            writeFileSync(join(root, "bmi-calculator", "__next._index.txt"), "index");
            writeFileSync(join(root, "bmi-calculator", "__next._tree.txt"), "tree");
            writeFileSync(join(root, "bmi-calculator", "__next.bmi-calculator", "__PAGE__.txt"), "page");

            expect(countFiles(root)).toBe(8);
            expect(pruneExportAssets(root)).toBe(3);
            expect(countFiles(root)).toBe(5);
            expect(existsSync(join(root, "bmi-calculator.html"))).toBe(true);
            expect(existsSync(join(root, "bmi-calculator.txt"))).toBe(true);
            expect(existsSync(join(root, "bmi-calculator", "__next._tree.txt"))).toBe(true);
            expect(existsSync(join(root, "bmi-calculator", "__next.bmi-calculator", "__PAGE__.txt"))).toBe(
                true,
            );
            expect(existsSync(join(root, "_next", "static", "chunks", "main.js"))).toBe(true);
            expect(existsSync(join(root, "bmi-calculator", "__next._full.txt"))).toBe(false);
        } finally {
            rmSync(root, { recursive: true, force: true });
        }
    });

    it("stays under the Cloudflare Workers Free asset limit", () => {
        expect(CLOUDFLARE_FREE_ASSET_LIMIT).toBe(20_000);
    });
});
