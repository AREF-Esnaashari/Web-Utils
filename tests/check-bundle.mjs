#!/usr/bin/env node
/**
 * Bundle regression check for the static export in out/.
 *
 * Heavy runtimes must not appear in the homepage (or other lightweight routes).
 * Size budgets are tripwires, not micro-benchmarks — CI runners vary, so the
 * numbers are well above today's measured sizes and fail only on large growth.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "out");
const NEXT_STATIC = join(OUT, "_next", "static");

const HEAVY_MARKERS = [
    { id: "monaco-editor", re: /monaco-editor/ },
    { id: "pyodide", re: /loadPyodide|cdn\.jsdelivr\.net\/pyodide/ },
    { id: "mermaid", re: /mermaid/ },
    { id: "sqlite wasm", re: /sql_bg\.wasm|sql-wasm|initSqlJs/ },
    { id: "mp4-muxer", re: /mp4-muxer|ArrayBufferTarget/ },
    { id: "password-wasm", re: /brute_force_batch|generate_passphrase/ },
    { id: "js-interpreter", re: /js-interpreter/ },
];

const LIGHT_PAGES = ["index.html", "time.html", "qr.html", "about.html"];

/** First-load JS referenced by a light page, in bytes. /time also loads GSAP + dnd-kit. */
const PAGE_JS_BUDGET = 1600 * 1024;
/** Largest single JS file in the whole export (e.g. lazy-loaded @babel/standalone). */
const CHUNK_BUDGET = 3.5 * 1024 * 1024;

function walkJs(dir, acc = []) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const path = join(dir, entry.name);
        if (entry.isDirectory()) walkJs(path, acc);
        else if (entry.name.endsWith(".js")) acc.push(path);
    }
    return acc;
}

function scriptSrcs(html) {
    return [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => m[1]);
}

function resolveOut(src) {
    const path = src.startsWith("/") ? src.slice(1) : src;
    return join(OUT, path);
}

const failures = [];

for (const page of LIGHT_PAGES) {
    const htmlPath = join(OUT, page);
    const html = readFileSync(htmlPath, "utf8");
    const srcs = scriptSrcs(html);
    let total = 0;
    const blobs = [];
    for (const src of srcs) {
        if (!src.includes("/_next/")) continue;
        const file = resolveOut(src);
        const buf = readFileSync(file);
        total += buf.byteLength;
        blobs.push(buf.toString("utf8"));
    }
    const combined = blobs.join("\n");
    for (const marker of HEAVY_MARKERS) {
        if (marker.re.test(combined)) {
            failures.push(`${page} first-load JS contains ${marker.id}`);
        }
    }
    if (total > PAGE_JS_BUDGET) {
        failures.push(`${page} first-load JS is ${total} bytes (budget ${PAGE_JS_BUDGET})`);
    }
    console.log(`bundle ${page}: ${(total / 1024).toFixed(1)} KB in ${srcs.length} scripts`);
}

const jsFiles = walkJs(NEXT_STATIC);
let largest = { path: "", size: 0 };
for (const file of jsFiles) {
    const size = statSync(file).size;
    if (size > largest.size) largest = { path: file, size };
}
console.log(`largest chunk: ${(largest.size / 1024).toFixed(1)} KB  ${largest.path}`);
if (largest.size > CHUNK_BUDGET) {
    failures.push(`largest JS chunk is ${largest.size} bytes (budget ${CHUNK_BUDGET}): ${largest.path}`);
}

if (failures.length) {
    console.error("Bundle check failed:");
    for (const line of failures) console.error(`  - ${line}`);
    process.exit(1);
}

console.log("bundle check passed");
