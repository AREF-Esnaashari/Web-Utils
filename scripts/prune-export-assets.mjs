/**
 * Next.js 16 static export writes several duplicate RSC segment files per
 * route. An 800-tool + locale export then exceeds the Cloudflare Workers
 * Free limit of 20,000 static files per version.
 *
 * Run only for Cloudflare Workers (`npm run prune:cloudflare`, wrangler.jsonc
 * build.command), never in `npm run build`: the client router prefetches
 * `__next._head.txt` and `__next._index.txt`, so GitHub Pages must keep them
 * or every sidebar link logs a 404.
 *
 * HTML, the per-route `.txt` RSC payload, `__next._tree.txt`, `__PAGE__.txt`,
 * and `_next/static` stay so full page loads and client navigation keep working.
 */
import { readdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";

export const CLOUDFLARE_FREE_ASSET_LIMIT = 20_000;

/** Fat duplicates of the route HTML / RSC payload. Safe to drop. */
export const PRUNE_SEGMENT_FILES = new Set([
    "__next._full.txt",
    "__next._head.txt",
    "__next._index.txt",
]);

export function shouldPruneExportAsset(name) {
    return PRUNE_SEGMENT_FILES.has(name);
}

export function countFiles(dir) {
    let count = 0;
    for (const name of readdirSync(dir)) {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) count += countFiles(path);
        else count += 1;
    }
    return count;
}

export function pruneExportAssets(outDir) {
    let removed = 0;
    for (const name of readdirSync(outDir)) {
        const path = join(outDir, name);
        // `_next/static` is the webpack/turbopack output. `__next.*` is per-route RSC.
        if (name === "_next") continue;
        const stat = statSync(path);
        if (stat.isDirectory()) {
            removed += pruneExportAssets(path);
            continue;
        }
        if (shouldPruneExportAsset(name)) {
            rmSync(path);
            removed += 1;
        }
    }
    return removed;
}

function isMain() {
    const invoked = process.argv[1]?.replaceAll("\\", "/");
    return Boolean(invoked?.endsWith("prune-export-assets.mjs"));
}

function main() {
    const outDir = join(process.cwd(), "out");
    const before = countFiles(outDir);
    const removed = pruneExportAssets(outDir);
    const after = countFiles(outDir);
    console.log(
        `prune-export-assets: removed ${removed} segment files (${before} → ${after})`,
    );
    if (after >= CLOUDFLARE_FREE_ASSET_LIMIT) {
        console.error(
            `Static export has ${after} files; Cloudflare Workers Free allows ${CLOUDFLARE_FREE_ASSET_LIMIT}.`,
        );
        process.exit(1);
    }
}

if (isMain()) main();
