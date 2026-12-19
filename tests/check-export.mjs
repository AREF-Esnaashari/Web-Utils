#!/usr/bin/env node
/**
 * Smoke check for the static export in out/, run in CI after `npm run build`.
 *
 * Every tool page that has help content (keys of TOOL_SEO_CONTENT) must have
 * been exported as a real, indexable page: a title, a meta description, one
 * <h1>, the "How to use it" section, FAQPage JSON-LD when it has FAQs, a
 * canonical link, and no Next.js error page. No browser is needed, so it is
 * fast and has no dependencies.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const OUT = join(ROOT, "out");

if (!existsSync(OUT)) {
    console.error("out/ is missing. Run `npm run build` first.");
    process.exit(1);
}

const contentSource = readFileSync(join(ROOT, "lib/seo/tool-seo-content.ts"), "utf8");
const paths = [...contentSource.matchAll(/^ {4}"(\/[a-z0-9-]+)": \{\r?$/gm)].map((match) => match[1]);
if (paths.length < 50) {
    console.error(`Expected at least 50 tool pages with help content, found ${paths.length}. Did the content file format change?`);
    process.exit(1);
}

/** Help entries with FAQs, so FAQPage JSON-LD is expected on the page. */
function hasFaqs(path) {
    const start = contentSource.indexOf(`    "${path}": {`);
    const next = contentSource.indexOf('\n    "/', start + 1);
    const block = contentSource.slice(start, next === -1 ? undefined : next);
    return /faqs: \[\s*\{/.test(block);
}

function pageFile(path) {
    const flat = join(OUT, `${path.slice(1)}.html`);
    if (existsSync(flat)) return flat;
    const nested = join(OUT, path.slice(1), "index.html");
    return existsSync(nested) ? nested : null;
}

const failures = [];
for (const path of paths) {
    const file = pageFile(path);
    if (!file) {
        failures.push(`${path}: no exported HTML file`);
        continue;
    }
    const html = readFileSync(file, "utf8");
    const problems = [];
    const title = /<title>([^<]*)<\/title>/.exec(html)?.[1]?.trim();
    if (!title) problems.push("missing <title>");
    if (!/<meta name="description" content="[^"]{20,}"/.test(html)) problems.push("missing or short meta description");
    const h1Count = (html.match(/<h1[\s>]/g) ?? []).length;
    if (h1Count < 1) problems.push("no <h1>");
    if (!html.includes("How to use it")) problems.push('no "How to use it" help section');
    if (hasFaqs(path) && !html.includes('"FAQPage"')) problems.push("FAQs but no FAQPage JSON-LD");
    if (!/<link rel="canonical" href="[^"]+"/.test(html)) problems.push("no canonical link");
    if (/<meta name="robots" content="[^"]*noindex/.test(html)) problems.push("marked noindex");
    if (/This page could not be found|Application error: a client-side exception/.test(html)) problems.push("Next.js error page");
    if (problems.length) failures.push(`${path}: ${problems.join(", ")}`);
}

if (failures.length) {
    console.error(`Export smoke check failed for ${failures.length} of ${paths.length} tool pages:`);
    for (const failure of failures) console.error(`  - ${failure}`);
    process.exit(1);
}
console.log(`Export smoke check passed: ${paths.length} tool pages are exported, indexable and have their help content.`);
