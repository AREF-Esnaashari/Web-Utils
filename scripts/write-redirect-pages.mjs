/**
 * GitHub Pages can't send HTTP redirects, so each moved URL gets a tiny static
 * page that points to the new one: canonical link plus an instant meta
 * refresh, which Google treats like a permanent redirect.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const SITE = "https://webutils.site";

export const REDIRECTS = [
    ["/view", "/json-formatter"],
    ["/view/html", "/html-preview"],
    ["/view/json", "/json-formatter"],
    ["/view/yaml", "/yaml-formatter"],
    ["/view/react", "/react-preview"],
    ["/view/markdown", "/markdown-preview"],
    ["/view/xml", "/xml-formatter"],
    ["/view/svg", "/svg-viewer"],
    ["/view/csv", "/csv-viewer"],
    ["/view/android-xml", "/android-xml-viewer"],
];

/** Parse `from to [status]` lines; skip comments and blanks. */
export function parseRedirects(text) {
    return text
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line && !line.startsWith("#"))
        .map((line) => line.split(/\s+/))
        .filter(([from, to]) => from?.startsWith("/") && to?.startsWith("/"))
        .map(([from, to]) => [from.replace(/\/+$/, ""), to]);
}

export function redirectPage(to) {
    const url = `${SITE}${to}`;
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Moved</title>
<link rel="canonical" href="${url}">
<meta http-equiv="refresh" content="0; url=${to}">
</head>
<body><p>This page moved to <a href="${to}">${url}</a>.</p></body>
</html>
`;
}

export function writeRedirectPages(outDir, redirects, basePath = "") {
    for (const [from, target] of redirects) {
        // PR previews live in a sub-folder; send them to the preview copy.
        const to = `${basePath}${target}`;
        // Pages serves /view/html from view/html.html, and /view/html/ from
        // view/html/index.html; write both so either form lands.
        for (const file of [`${from}.html`, `${from}/index.html`]) {
            const path = join(outDir, file);
            mkdirSync(dirname(path), { recursive: true });
            writeFileSync(path, redirectPage(to));
        }
    }
    return redirects.length;
}

const invoked = process.argv[1]?.replaceAll("\\", "/");
if (invoked?.endsWith("write-redirect-pages.mjs")) {
    const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");
    const count = writeRedirectPages(join(process.cwd(), "out"), REDIRECTS, basePath);
    console.log(`write-redirect-pages: wrote ${count} redirect pages`);
}
