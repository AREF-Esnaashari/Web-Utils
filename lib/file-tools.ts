/** File utilities: checksums, EPUB text, Office metadata removal and GPS format conversion. */

import { strFromU8, strToU8, unzipSync, zipSync, type Zippable } from "fflate";

export interface InputFile {
    name: string;
    bytes: Uint8Array;
    type?: string;
}

export interface FileResult {
    text?: string;
    files?: { name: string; bytes: Uint8Array; mime: string }[];
}

type Fields = Record<string, string>;

const stem = (name: string) => name.replace(/\.[^.]+$/, "") || "file";

function one(files: InputFile[], what: string): InputFile {
    if (!files.length) throw new Error(`Choose ${what}.`);
    return files[0];
}

let CRC_TABLE: Uint32Array | null = null;

export function crc32(bytes: Uint8Array): number {
    if (!CRC_TABLE) {
        CRC_TABLE = new Uint32Array(256);
        for (let n = 0; n < 256; n++) {
            let c = n;
            for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
            CRC_TABLE[n] = c >>> 0;
        }
    }
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 255] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
}

const hex = (b: ArrayBuffer) => Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, "0")).join("");

/** CRC32 and SHA checksums for each file, with an optional expected value to compare. */
export async function fileChecksums(files: InputFile[], fields: Fields = {}): Promise<FileResult> {
    if (!files.length) throw new Error("Choose one or more files.");
    const expected = (fields.expected ?? "").trim().toLowerCase().replace(/\s+/g, "");
    const blocks: string[] = [];
    let matched = false;
    for (const f of files) {
        const sums: [string, string][] = [["CRC32", crc32(f.bytes).toString(16).padStart(8, "0")]];
        for (const algo of ["SHA-1", "SHA-256", "SHA-384", "SHA-512"]) sums.push([algo, hex(await crypto.subtle.digest(algo, f.bytes as BufferSource))]);
        const hit = expected ? sums.find(([, v]) => v === expected) : undefined;
        if (hit) matched = true;
        blocks.push([`${f.name} (${f.bytes.length.toLocaleString("en-US")} bytes)`, ...sums.map(([k, v]) => `${k.padEnd(8)} ${v}${hit?.[1] === v ? "  ← matches" : ""}`)].join("\n"));
    }
    if (expected) blocks.push(matched ? "The expected checksum matches." : "No checksum matches the expected value.");
    return { text: blocks.join("\n\n") };
}

/* ---------- EPUB ---------- */

function stripHtml(html: string): string {
    return html
        .replace(/<(script|style|head)[\s\S]*?<\/\1>/gi, "")
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<\/(p|div|h[1-6]|li|tr|blockquote|section|article)>/gi, "\n\n")
        .replace(/<li[^>]*>/gi, "• ")
        .replace(/<[^>]+>/g, "")
        .replace(/&nbsp;/g, " ")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;|&apos;/g, "'")
        .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
        .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
        .replace(/&amp;/g, "&")
        .replace(/[ \t]+/g, " ")
        .replace(/ *\n */g, "\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
}

const attr = (tag: string, name: string) => new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`, "i").exec(tag)?.[1];

export function epubText(bytes: Uint8Array): { title: string; chapters: string[] } {
    let zip: Record<string, Uint8Array>;
    try {
        zip = unzipSync(bytes);
    } catch {
        throw new Error("This file is not a valid EPUB (ZIP) archive.");
    }
    const container = zip["META-INF/container.xml"];
    if (!container) throw new Error("This EPUB has no META-INF/container.xml.");
    const opfPath = attr(/<rootfile\s[^>]*>/i.exec(strFromU8(container))?.[0] ?? "", "full-path");
    if (!opfPath || !zip[opfPath]) throw new Error("The EPUB package file is missing.");
    const opf = strFromU8(zip[opfPath]);
    const base = opfPath.includes("/") ? opfPath.slice(0, opfPath.lastIndexOf("/") + 1) : "";
    const manifest = new Map<string, string>();
    for (const m of opf.matchAll(/<item\b[^>]*>/gi)) {
        const id = attr(m[0], "id"), href = attr(m[0], "href");
        if (id && href) manifest.set(id, href);
    }
    const title = stripHtml(/<dc:title[^>]*>([\s\S]*?)<\/dc:title>/i.exec(opf)?.[1] ?? "") || "Untitled";
    const chapters: string[] = [];
    for (const m of opf.matchAll(/<itemref\b[^>]*>/gi)) {
        const href = manifest.get(attr(m[0], "idref") ?? "");
        if (!href) continue;
        const path = decodeURIComponent(base + href.split("#")[0]);
        const file = zip[path];
        if (file) {
            const text = stripHtml(strFromU8(file));
            if (text) chapters.push(text);
        }
    }
    if (!chapters.length) throw new Error("No readable chapters were found; the book may be DRM-protected.");
    return { title, chapters };
}

export async function epubToText(files: InputFile[]): Promise<FileResult> {
    const f = one(files, "an EPUB file");
    const { title, chapters } = epubText(f.bytes);
    const text = `${title}\n\n${chapters.join("\n\n* * *\n\n")}`;
    return { text: text.length > 200_000 ? `${text.slice(0, 200_000)}\n\n[Preview truncated; download the full text.]` : text, files: [{ name: `${stem(f.name)}.txt`, bytes: strToU8(text), mime: "text/plain" }] };
}

/* ---------- Office metadata ---------- */

const OFFICE_MIME: Record<string, string> = {
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
};

export function stripOfficeMetadata(bytes: Uint8Array): { bytes: Uint8Array; removed: string[] } {
    let zip: Record<string, Uint8Array>;
    try {
        zip = unzipSync(bytes);
    } catch {
        throw new Error("This is not a DOCX, XLSX or PPTX file.");
    }
    if (!zip["[Content_Types].xml"]) throw new Error("This is not an Office Open XML document.");
    const removed: string[] = [];
    const out: Zippable = {};
    for (const [path, data] of Object.entries(zip)) {
        if (path === "docProps/core.xml") {
            const xml = strFromU8(data);
            const kept = xml.replace(/<(dc:creator|cp:lastModifiedBy|dc:title|dc:subject|dc:description|cp:keywords|cp:category|cp:contentStatus|cp:revision|dcterms:created|dcterms:modified|cp:lastPrinted)\b[^>]*?(?:\/>|>[\s\S]*?<\/\1>)/g, (m, tag) => {
                if (!/^<[^>]*\/>$/.test(m) && m.replace(/<[^>]+>/g, "").trim()) removed.push(`${tag}: ${m.replace(/<[^>]+>/g, "").trim()}`);
                return "";
            });
            out[path] = strToU8(kept);
        } else if (path === "docProps/app.xml") {
            const xml = strFromU8(data);
            out[path] = strToU8(
                xml.replace(/<(Company|Manager|HyperlinkBase|Template)>([\s\S]*?)<\/\1>/g, (_, tag, v) => {
                    if (v.trim()) removed.push(`${tag}: ${v.trim()}`);
                    return `<${tag}></${tag}>`;
                }),
            );
        } else if (path === "docProps/custom.xml") {
            removed.push("custom document properties");
            out[path] = strToU8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/custom-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"/>');
        } else if (/^(word\/people\.xml|word\/commentsExtended\.xml)$/.test(path)) {
            out[path] = data;
        } else if (/^(word|ppt|xl)\/.*\.xml$/.test(path) && /w:rsid|w:author=|<p:cmAuthor/.test(strFromU8(data).slice(0, 200000))) {
            const xml = strFromU8(data);
            const cleaned = xml.replace(/\sw:rsid\w*="[^"]*"/g, "").replace(/(w:author=")[^"]*(")/g, (m, a, b) => {
                removed.push("tracked-change author");
                return `${a}Author${b}`;
            });
            out[path] = strToU8(cleaned);
        } else out[path] = [data, { level: 6 }];
    }
    return { bytes: zipSync(out, { level: 6 }), removed: [...new Set(removed)] };
}

export async function removeOfficeMetadata(files: InputFile[]): Promise<FileResult> {
    if (!files.length) throw new Error("Choose a DOCX, XLSX or PPTX file.");
    const outFiles: NonNullable<FileResult["files"]> = [];
    const report: string[] = [];
    for (const f of files) {
        const ext = (/\.([a-z]+)$/i.exec(f.name)?.[1] ?? "docx").toLowerCase();
        const { bytes, removed } = stripOfficeMetadata(f.bytes);
        outFiles.push({ name: `${stem(f.name)}-clean.${ext}`, bytes, mime: OFFICE_MIME[ext] ?? "application/octet-stream" });
        report.push(`${f.name}: ${removed.length ? `removed ${removed.join("; ")}` : "no personal metadata found; file rewritten without it"}`);
    }
    return { text: report.join("\n"), files: outFiles };
}

/* ---------- GPX / KML / GeoJSON ---------- */

type Position = [number, number] | [number, number, number];
interface Feature {
    type: "Feature";
    properties: Record<string, string>;
    geometry: { type: "Point"; coordinates: Position } | { type: "LineString"; coordinates: Position[] } | { type: "Polygon"; coordinates: Position[][] };
}

const tagText = (xml: string, tag: string) => {
    const m = new RegExp(`<(?:\\w+:)?${tag}\\b[^>]*>([\\s\\S]*?)</(?:\\w+:)?${tag}>`, "i").exec(xml);
    return m ? m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").trim() : "";
};

function gpxPoint(tag: string): Position {
    const lat = Number(attr(tag, "lat")), lon = Number(attr(tag, "lon"));
    const ele = Number(tagText(tag, "ele"));
    return Number.isFinite(ele) && tagText(tag, "ele") ? [lon, lat, ele] : [lon, lat];
}

export function parseGpx(xml: string): Feature[] {
    const out: Feature[] = [];
    for (const m of xml.matchAll(/<wpt\b[^>]*>[\s\S]*?<\/wpt>|<wpt\b[^>]*\/>/gi)) out.push({ type: "Feature", properties: { name: tagText(m[0], "name") }, geometry: { type: "Point", coordinates: gpxPoint(m[0]) } });
    for (const m of xml.matchAll(/<(trk|rte)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
        const pts = [...m[2].matchAll(/<(?:trkpt|rtept)\b[^>]*(?:\/>|>[\s\S]*?<\/(?:trkpt|rtept)>)/gi)].map((p) => gpxPoint(p[0]));
        if (pts.length) out.push({ type: "Feature", properties: { name: tagText(m[2].split(/<trkseg|<rtept/i)[0], "name") }, geometry: { type: "LineString", coordinates: pts } });
    }
    return out;
}

const kmlCoords = (s: string): Position[] =>
    s
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((t) => t.split(",").map(Number) as Position);

export function parseKml(xml: string): Feature[] {
    const out: Feature[] = [];
    for (const m of xml.matchAll(/<Placemark\b[^>]*>([\s\S]*?)<\/Placemark>/gi)) {
        const body = m[1];
        const properties = { name: tagText(body, "name"), description: tagText(body, "description") };
        if (/<Point\b/i.test(body)) out.push({ type: "Feature", properties, geometry: { type: "Point", coordinates: kmlCoords(tagText(tagText(body, "Point"), "coordinates"))[0] } });
        for (const l of body.matchAll(/<LineString\b[^>]*>([\s\S]*?)<\/LineString>/gi)) out.push({ type: "Feature", properties, geometry: { type: "LineString", coordinates: kmlCoords(tagText(l[1], "coordinates")) } });
        for (const p of body.matchAll(/<Polygon\b[^>]*>([\s\S]*?)<\/Polygon>/gi)) {
            const rings = [...p[1].matchAll(/<coordinates>([\s\S]*?)<\/coordinates>/gi)].map((c) => kmlCoords(c[1]));
            out.push({ type: "Feature", properties, geometry: { type: "Polygon", coordinates: rings } });
        }
    }
    return out;
}

export function parseGeojson(text: string): Feature[] {
    let data: { type?: string; features?: unknown[]; geometry?: unknown; coordinates?: unknown };
    try {
        data = JSON.parse(text);
    } catch {
        throw new Error("The GeoJSON is not valid JSON.");
    }
    const feats = data.type === "FeatureCollection" ? (data.features ?? []) : data.type === "Feature" ? [data] : [{ type: "Feature", properties: {}, geometry: data }];
    const out: Feature[] = [];
    for (const f of feats as { properties?: Record<string, unknown>; geometry?: { type: string; coordinates: unknown } }[]) {
        const g = f.geometry;
        if (!g) continue;
        const properties = Object.fromEntries(Object.entries(f.properties ?? {}).map(([k, v]) => [k, String(v ?? "")]));
        const push = (type: string, coordinates: unknown) => out.push({ type: "Feature", properties, geometry: { type, coordinates } as Feature["geometry"] });
        if (g.type === "Point" || g.type === "LineString" || g.type === "Polygon") push(g.type, g.coordinates);
        else if (g.type === "MultiPoint") (g.coordinates as Position[]).forEach((c) => push("Point", c));
        else if (g.type === "MultiLineString") (g.coordinates as Position[][]).forEach((c) => push("LineString", c));
        else if (g.type === "MultiPolygon") (g.coordinates as Position[][][]).forEach((c) => push("Polygon", c));
    }
    return out;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function toGpx(features: Feature[]): string {
    const pt = (tag: string, c: Position) => `<${tag} lat="${c[1]}" lon="${c[0]}">${c[2] !== undefined ? `<ele>${c[2]}</ele>` : ""}</${tag}>`;
    const body = features
        .map((f) => {
            const name = f.properties.name ? `<name>${esc(f.properties.name)}</name>` : "";
            if (f.geometry.type === "Point") return `  ${pt("wpt", f.geometry.coordinates).replace(">", `>${name}`)}`;
            const line = f.geometry.type === "Polygon" ? f.geometry.coordinates[0] : f.geometry.coordinates;
            return `  <trk>${name}<trkseg>\n${line.map((c) => `    ${pt("trkpt", c)}`).join("\n")}\n  </trkseg></trk>`;
        })
        .join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Web Utils" xmlns="http://www.topografix.com/GPX/1/1">\n${body}\n</gpx>\n`;
}

export function toKml(features: Feature[]): string {
    const coords = (cs: Position[]) => cs.map((c) => c.join(",")).join(" ");
    const body = features
        .map((f) => {
            const g = f.geometry;
            const geom = g.type === "Point" ? `<Point><coordinates>${g.coordinates.join(",")}</coordinates></Point>` : g.type === "LineString" ? `<LineString><coordinates>${coords(g.coordinates)}</coordinates></LineString>` : `<Polygon>${g.coordinates.map((r, i) => `<${i ? "innerBoundaryIs" : "outerBoundaryIs"}><LinearRing><coordinates>${coords(r)}</coordinates></LinearRing></${i ? "innerBoundaryIs" : "outerBoundaryIs"}>`).join("")}</Polygon>`;
            return `    <Placemark>${f.properties.name ? `<name>${esc(f.properties.name)}</name>` : ""}${geom}</Placemark>`;
        })
        .join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2">\n  <Document>\n${body}\n  </Document>\n</kml>\n`;
}

export function readGeoFile(f: InputFile): Feature[] {
    const text = strFromU8(f.bytes);
    const ext = (/\.([a-z]+)$/i.exec(f.name)?.[1] ?? "").toLowerCase();
    const feats = ext === "gpx" || /<gpx\b/i.test(text) ? parseGpx(text) : ext === "kml" || /<kml\b/i.test(text) ? parseKml(text) : parseGeojson(text);
    if (!feats.length) throw new Error(`${f.name} has no points, tracks or shapes.`);
    return feats;
}

export async function convertGeoFile(files: InputFile[], fields: Fields = {}): Promise<FileResult> {
    const f = one(files, "a GPX, KML or GeoJSON file");
    const feats = readGeoFile(f);
    const to = fields.to || "geojson";
    const data = to === "gpx" ? toGpx(feats) : to === "kml" ? toKml(feats) : JSON.stringify({ type: "FeatureCollection", features: feats }, null, 2);
    const mime = to === "gpx" ? "application/gpx+xml" : to === "kml" ? "application/vnd.google-earth.kml+xml" : "application/geo+json";
    return { text: `${geoSummary(feats)}\n\nConverted to ${to.toUpperCase()}.`, files: [{ name: `${stem(f.name)}.${to}`, bytes: strToU8(data), mime }] };
}

function haversine(a: Position, b: Position): number {
    const R = 6371008.8, rad = Math.PI / 180;
    const dLat = (b[1] - a[1]) * rad, dLon = (b[0] - a[0]) * rad;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * rad) * Math.cos(b[1] * rad) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
}

export function geoSummary(feats: Feature[]): string {
    const counts = { Point: 0, LineString: 0, Polygon: 0 };
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity, length = 0, vertices = 0;
    for (const f of feats) {
        counts[f.geometry.type]++;
        const pts = f.geometry.type === "Point" ? [f.geometry.coordinates] : f.geometry.type === "LineString" ? f.geometry.coordinates : f.geometry.coordinates.flat();
        if (f.geometry.type === "LineString") for (let i = 1; i < pts.length; i++) length += haversine(pts[i - 1], pts[i]);
        for (const p of pts) {
            vertices++;
            minX = Math.min(minX, p[0]);
            maxX = Math.max(maxX, p[0]);
            minY = Math.min(minY, p[1]);
            maxY = Math.max(maxY, p[1]);
        }
    }
    return [
        `Features: ${feats.length} (${counts.Point} points, ${counts.LineString} lines, ${counts.Polygon} polygons)`,
        `Vertices: ${vertices.toLocaleString("en-US")}`,
        `Bounds: ${minY.toFixed(5)}, ${minX.toFixed(5)} to ${maxY.toFixed(5)}, ${maxX.toFixed(5)}`,
        counts.LineString ? `Line length: ${(length / 1000).toFixed(2)} km` : "",
    ]
        .filter(Boolean)
        .join("\n");
}

/** Render features as an SVG map preview with an equirectangular projection. */
export function geoSvg(feats: Feature[], size = 640): string {
    const all = feats.flatMap((f) => (f.geometry.type === "Point" ? [f.geometry.coordinates] : f.geometry.type === "LineString" ? f.geometry.coordinates : f.geometry.coordinates.flat()));
    const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    const kx = Math.cos((((minY + maxY) / 2) * Math.PI) / 180) || 1;
    const w = Math.max(1e-9, (maxX - minX) * kx), h = Math.max(1e-9, maxY - minY);
    const s = (size - 40) / Math.max(w, h);
    const W = Math.round(w * s + 40), H = Math.round(h * s + 40);
    const pr = (p: Position) => `${(20 + (p[0] - minX) * kx * s).toFixed(1)},${(20 + (maxY - p[1]) * s).toFixed(1)}`;
    const shapes = feats.map((f) => {
        const g = f.geometry;
        if (g.type === "Point") {
            const [x, y] = pr(g.coordinates).split(",");
            return `<circle cx="${x}" cy="${y}" r="4" fill="#dc2626"><title>${esc(f.properties.name ?? "")}</title></circle>`;
        }
        if (g.type === "LineString") return `<polyline points="${g.coordinates.map(pr).join(" ")}" fill="none" stroke="#2563eb" stroke-width="2"/>`;
        return `<path d="${g.coordinates.map((r) => `M${r.map(pr).join("L")}Z`).join("")}" fill="#2563eb33" stroke="#2563eb" stroke-width="1.5" fill-rule="evenodd"/>`;
    });
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#f8fafc"/>${shapes.join("")}</svg>`;
}

export async function viewGeojson(files: InputFile[]): Promise<FileResult> {
    const f = one(files, "a GeoJSON, GPX or KML file");
    const feats = readGeoFile(f);
    const props = [...new Set(feats.flatMap((x) => Object.keys(x.properties)))];
    const list = feats.slice(0, 50).map((x, i) => `${i + 1}. ${x.geometry.type}${x.properties.name ? ` – ${x.properties.name}` : ""}`);
    return {
        text: [geoSummary(feats), props.length ? `Properties: ${props.join(", ")}` : "", "", ...list, feats.length > 50 ? `… ${feats.length - 50} more` : ""].filter((l, i) => l || i === 2).join("\n"),
        files: [{ name: `${stem(f.name)}-map.svg`, bytes: strToU8(geoSvg(feats)), mime: "image/svg+xml" }],
    };
}
