/** SVG utilities: optimise, inspect, transform paths, build sprites and rasterise. */

import { strFromU8, strToU8 } from "fflate";

type Fields = Record<string, string>;

export interface SvgFile {
    name: string;
    bytes: Uint8Array;
    type?: string;
}

export interface SvgResult {
    text?: string;
    files?: { name: string; bytes: Uint8Array; mime: string }[];
}

const stem = (n: string) => n.replace(/\.[^.]+$/, "") || "image";

function roundNumbers(s: string, precision: number): string {
    return s.replace(/-?\d*\.\d+(?:e-?\d+)?/gi, (n) => {
        const v = Number(n);
        const r = Number(v.toFixed(precision));
        return String(r).replace(/^(-?)0\./, "$1.");
    });
}

/** Lossless-by-default cleanup: comments, metadata, editor namespaces, whitespace and number precision. */
export function optimizeSvg(svg: string, opts: { precision?: number; keepIds?: boolean; removeDimensions?: boolean } = {}): string {
    if (!/<svg\b/i.test(svg)) throw new Error("Paste SVG markup that contains an <svg> element.");
    const precision = opts.precision ?? 3;
    let s = svg
        .replace(/<\?xml[\s\S]*?\?>/g, "")
        .replace(/<!DOCTYPE[\s\S]*?>/gi, "")
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/<metadata\b[\s\S]*?<\/metadata>/gi, "")
        .replace(/<(sodipodi|inkscape):[\w-]+\b[\s\S]*?(\/>|<\/\1:[\w-]+>)/gi, "")
        .replace(/\s(xmlns:(sodipodi|inkscape|sketch|serif|figma)|sodipodi:[\w-]+|inkscape:[\w-]+|sketch:[\w-]+|serif:[\w-]+|data-name|xml:space)="[^"]*"/gi, "")
        .replace(/<title>\s*<\/title>|<desc>\s*<\/desc>|<defs>\s*<\/defs>|<g>\s*<\/g>/gi, "")
        .replace(/\s(version|enable-background)="[^"]*"/gi, "");
    if (!opts.keepIds) {
        const used = new Set([...s.matchAll(/(?:url\(#|href="#)([\w.-]+)/g)].map((m) => m[1]));
        s = s.replace(/\sid="([^"]*)"/g, (m, id) => (used.has(id) ? m : ""));
    }
    if (opts.removeDimensions && /viewBox=/i.test(s)) s = s.replace(/(<svg\b[^>]*?)\s(width|height)="[^"]*"/gi, "$1").replace(/(<svg\b[^>]*?)\s(width|height)="[^"]*"/gi, "$1");
    s = s.replace(/\s(d|points|transform|viewBox|x|y|x1|x2|y1|y2|cx|cy|r|rx|ry|width|height|stroke-width|offset)="([^"]*)"/g, (_, k, v) => {
        const tidy = roundNumbers(v, precision).replace(/\s*,\s*/g, ",").replace(/\s+/g, " ").trim();
        return ` ${k}="${k === "d" ? tidy.replace(/ ?([A-DF-Za-df-z]) ?/g, "$1") : tidy}"`;
    });
    s = s
        .replace(/>\s+</g, "><")
        .replace(/\s{2,}/g, " ")
        .replace(/\s+\/>/g, "/>")
        .trim();
    return s;
}

export function optimizeSvgTool(fields: Fields): string {
    const input = fields.svg ?? fields.text ?? "";
    const out = optimizeSvg(input, { precision: Number(fields.precision ?? 3), keepIds: fields.ids === "keep", removeDimensions: fields.dimensions === "remove" });
    const a = new TextEncoder().encode(input).length, b = new TextEncoder().encode(out).length;
    return `${out}\n\n<!-- ${a.toLocaleString("en-US")} → ${b.toLocaleString("en-US")} bytes (${a ? (((a - b) / a) * 100).toFixed(1) : 0}% smaller) -->`;
}

export function inspectSvg(fields: Fields): string {
    const svg = fields.svg ?? fields.text ?? "";
    const root = /<svg\b[^>]*>/i.exec(svg)?.[0];
    if (!root) throw new Error("Paste SVG markup that contains an <svg> element.");
    const at = (n: string) => new RegExp(`\\s${n}="([^"]*)"`, "i").exec(root)?.[1];
    const tags = new Map<string, number>();
    for (const m of svg.matchAll(/<([a-zA-Z][\w:-]*)\b/g)) tags.set(m[1], (tags.get(m[1]) ?? 0) + 1);
    const colors = new Map<string, number>();
    for (const m of svg.matchAll(/(?:fill|stroke|stop-color|color)\s*[:=]\s*"?\s*(#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|[a-z]+)\b/gi)) {
        const c = m[1].toLowerCase();
        if (!["none", "currentcolor", "inherit", "transparent", "url"].includes(c)) colors.set(c, (colors.get(c) ?? 0) + 1);
    }
    const ids = [...svg.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    const risky = [/<script\b/i.test(svg) && "contains <script>", /\son\w+="/i.test(svg) && "has inline event handlers", /href="(?!#|data:)/i.test(svg) && "references external URLs", /<foreignObject\b/i.test(svg) && "uses <foreignObject>"].filter(Boolean);
    const pathData = [...svg.matchAll(/\sd="([^"]*)"/g)].reduce((s, m) => s + (m[1].match(/[a-z]/gi)?.length ?? 0), 0);
    return [
        `Size: ${new TextEncoder().encode(svg).length.toLocaleString("en-US")} bytes`,
        `Width × height: ${at("width") ?? "not set"} × ${at("height") ?? "not set"}`,
        `viewBox: ${at("viewBox") ?? "not set (the SVG will not scale cleanly)"}`,
        `Elements: ${[...tags.values()].reduce((a, b) => a + b, 0)} (${[...tags.entries()].sort((a, b) => b[1] - a[1]).map(([t, n]) => `${t} ${n}`).join(", ")})`,
        `Path commands: ${pathData}`,
        `Colours: ${colors.size ? [...colors.entries()].sort((a, b) => b[1] - a[1]).map(([c, n]) => `${c} ×${n}`).join(", ") : "none"}`,
        `IDs: ${ids.length ? ids.join(", ") : "none"}`,
        `Text: ${/<text\b/i.test(svg) ? "yes (fonts may differ between machines)" : "no"}`,
        `Embedded images: ${(svg.match(/<image\b/gi) ?? []).length}`,
        `Security: ${risky.length ? risky.join("; ") : "no scripts, handlers or external links"}`,
    ].join("\n");
}

/* ---------- path transforms ---------- */

type Cmd = { c: string; v: number[] };

export function parsePath(d: string): Cmd[] {
    const out: Cmd[] = [];
    const re = /([MmLlHhVvCcSsQqTtAaZz])|(-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)/g;
    let cur: Cmd | null = null;
    for (const m of d.matchAll(re)) {
        if (m[1]) {
            cur = { c: m[1], v: [] };
            out.push(cur);
        } else if (cur) cur.v.push(Number(m[2]));
        else throw new Error("Path data must start with a command such as M.");
    }
    if (!out.length) throw new Error("Enter path data such as M10 10 L90 90.");
    return out;
}

const ARITY: Record<string, number> = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0 };

/** Convert to absolute commands, expanding implicit repeats. */
export function absolutePath(cmds: Cmd[]): Cmd[] {
    const out: Cmd[] = [];
    let x = 0, y = 0, sx = 0, sy = 0;
    for (const { c, v } of cmds) {
        const lc = c.toLowerCase(), rel = c === lc, n = ARITY[lc];
        if (lc === "z") {
            out.push({ c: "Z", v: [] });
            x = sx;
            y = sy;
            continue;
        }
        for (let i = 0; i < v.length; i += n) {
            const a = v.slice(i, i + n);
            if (a.length < n) throw new Error(`The ${c} command needs ${n} numbers.`);
            let C = lc.toUpperCase();
            if (lc === "m" && i > 0) C = "L";
            if (lc === "h") {
                x = rel ? x + a[0] : a[0];
                out.push({ c: "L", v: [x, y] });
                continue;
            }
            if (lc === "v") {
                y = rel ? y + a[0] : a[0];
                out.push({ c: "L", v: [x, y] });
                continue;
            }
            if (lc === "a") {
                const ex = rel ? x + a[5] : a[5], ey = rel ? y + a[6] : a[6];
                out.push({ c: "A", v: [a[0], a[1], a[2], a[3], a[4], ex, ey] });
                x = ex;
                y = ey;
                continue;
            }
            const pts = a.map((val, k) => (rel ? val + (k % 2 ? y : x) : val));
            out.push({ c: C, v: pts });
            x = pts[pts.length - 2];
            y = pts[pts.length - 1];
            if (lc === "m" && i === 0) {
                sx = x;
                sy = y;
            }
        }
    }
    return out;
}

export function transformPath(fields: Fields): string {
    const d = (fields.d ?? fields.text ?? "").replace(/^[\s\S]*?\bd="([^"]*)"[\s\S]*$/, "$1");
    const abs = absolutePath(parsePath(d));
    const sx = Number(fields.scaleX ?? fields.scale ?? 1) || 1, sy = Number(fields.scaleY ?? fields.scale ?? 1) || 1;
    const tx = Number(fields.translateX ?? 0) || 0, ty = Number(fields.translateY ?? 0) || 0;
    const p = Math.max(0, Math.min(6, Number(fields.precision ?? 2)));
    const f = (n: number) => String(Number(n.toFixed(p)));
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    const outCmds = abs.map(({ c, v }) => {
        if (c === "Z") return "Z";
        let vals: number[];
        if (c === "A") vals = [v[0] * Math.abs(sx), v[1] * Math.abs(sy), v[2], v[3], sx * sy < 0 ? 1 - v[4] : v[4], v[5] * sx + tx, v[6] * sy + ty];
        else vals = v.map((n, k) => (k % 2 ? n * sy + ty : n * sx + tx));
        const pts = c === "A" ? vals.slice(5) : vals;
        for (let k = 0; k < pts.length; k += 2) {
            minX = Math.min(minX, pts[k]);
            maxX = Math.max(maxX, pts[k]);
            minY = Math.min(minY, pts[k + 1]);
            maxY = Math.max(maxY, pts[k + 1]);
        }
        return c + vals.map(f).join(" ");
    });
    const out = outCmds.join("");
    const w = maxX - minX, h = maxY - minY;
    return [
        out,
        "",
        `Commands: ${abs.length}`,
        `Bounds (control points): x ${f(minX)} to ${f(maxX)}, y ${f(minY)} to ${f(maxY)} (${f(w)} × ${f(h)})`,
        `Suggested viewBox: ${f(minX)} ${f(minY)} ${f(w)} ${f(h)}`,
        "",
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${f(minX)} ${f(minY)} ${f(w)} ${f(h)}"><path d="${out}"/></svg>`,
    ].join("\n");
}

/* ---------- sprites ---------- */

/* ---------- SVG to React Component ---------- */

export function svgToReactComponent(
    files: SvgFile[],
    fields: Fields = {}
): SvgResult {
    if (files.length !== 1) {
        throw new Error("Choose exactly one SVG file.");
    }

    const file = files[0];
    const svg = strFromU8(file.bytes);

    const componentName = fields.componentName?.trim() || "SvgIcon";

    if (!/^[A-Z][A-Za-z0-9]*$/.test(componentName)) {
        throw new Error(
            "Component name must start with an uppercase letter and contain only letters and numbers."
        );
    }

    if (typeof DOMParser === "undefined") {
        throw new Error("SVG conversion requires a browser environment.");
    }

    const doc = new DOMParser().parseFromString(svg, "image/svg+xml");

    const parserError = doc.querySelector("parsererror");

    if (parserError) {
        throw new Error("This SVG file is invalid. Please upload a valid SVG file.");
    }

    const root = doc.documentElement;

    if (root.localName !== "svg") {
        throw new Error("The selected file does not contain an SVG root element.");
    }

    // Reject potentially unsafe SVG content.
    if (root.querySelector("script, foreignObject")) {
        throw new Error("SVG files containing script or foreignObject are not supported.");
    }

    const attributesToReact: Record<string, string> = {
        class: "className",
        for: "htmlFor",
        tabindex: "tabIndex",
        "xlink:href": "xlinkHref",
        "xml:space": "xmlSpace",
        "xml:lang": "xmlLang",
        "xml:base": "xmlBase",
    };

    function toReactAttribute(name: string): string {
        if (/^(aria|data)-/.test(name)) {
          return name;
        }
        if (attributesToReact[name]) {
            return attributesToReact[name];
        }

        return name.replace(/[-:]([a-z])/g, (_, char: string) => char.toUpperCase());
    }

    function convertStyle(style: string): string {
        const entries = style
            .split(";")
            .map((item) => item.trim())
            .filter(Boolean)
            .map((item) => {
                const separator = item.indexOf(":");

                if (separator === -1) return null;

                const property = item.slice(0, separator).trim();
                const value = item.slice(separator + 1).trim();

                if (!property || !value) return null;

                const key = property.startsWith("--")
                    ? `[${JSON.stringify(property)}]`
                    : property.replace(/-([a-z])/g, (_, char: string) =>
                          char.toUpperCase()
                      );

                return `${key}: ${JSON.stringify(value)}`;
            })
            .filter(Boolean);

        return `{ ${entries.join(", ")} }`;
    }

    function convertNode(node: Node, depth = 2): string {
        const indent = "    ".repeat(depth);

        if (node.nodeType === Node.TEXT_NODE) {
            const value = node.textContent ?? "";

            if (!value.trim()) return "";

            return `${indent}{${JSON.stringify(value)}}`;
        }

        if (node.nodeType !== Node.ELEMENT_NODE) {
            return "";
        }

        const element = node as Element;
        const tagName = element.tagName;

        const attributes = Array.from(element.attributes)
            .map((attribute) => {
                const { name, value } = attribute;

                // Remove XML namespace declarations from JSX.
                if (name === "xmlns" || name.startsWith("xmlns:")) {
                    return "";
                }

                // Reject event handlers and external references.
                if (/^on/i.test(name)) {
                    throw new Error(
                        `SVG event attribute "${name}" is not supported.`
                    );
                }

                if (
                    /^(href|xlink:href)$/i.test(name) &&
                    !value.startsWith("#")
                ) {
                    throw new Error(
                        "External SVG references are not supported."
                    );
                }

                const reactName = toReactAttribute(name);

                if (name === "style") {
                    return `style={${convertStyle(value)}}`;
                }

                return `${reactName}=${JSON.stringify(value)}`;
            })
            .filter(Boolean);

        const props = attributes.length
            ? " " + attributes.join(" ")
            : "";

        const children = Array.from(element.childNodes)
            .map((child) => convertNode(child, depth + 1))
            .filter(Boolean);

        if (children.length === 0) {
            return `${indent}<${tagName}${props} />`;
        }

        return [
            `${indent}<${tagName}${props}>`,
            ...children,
            `${indent}</${tagName}>`,
        ].join("\n");
    }

const jsx = convertNode(root, 2).replace(/^(\s*<svg\b)/, '$1 {...props}');

  const output = [
    'import type { SVGProps } from "react";',
    '',
    `export default function ${componentName}(`,
    '    props: SVGProps<SVGSVGElement>',
    ') {',
    '    return (',
    `        ${jsx.replace(/^ {8}/gm, '        ').replace(/^<svg/, '<svg {...props}')}`,
    '    );',
    '}',
  ].join('\n');

    return {
        text: output,
    };
}

export function buildSprite(files: SvgFile[], fields: Fields = {}): SvgResult {
    if (!files.length) throw new Error("Choose one or more SVG files.");
    const prefix = (fields.prefix ?? "icon-").replace(/[^\w-]/g, "");
    const symbols: string[] = [];
    const ids: string[] = [];
    for (const f of files) {
        const svg = strFromU8(f.bytes);
        const root = /<svg\b([^>]*)>([\s\S]*?)<\/svg>/i.exec(svg);
        if (!root) throw new Error(`${f.name} is not an SVG file.`);
        const viewBox = /viewBox="([^"]*)"/i.exec(root[1])?.[1] ?? (() => {
            const w = /\swidth="([\d.]+)/.exec(root[1])?.[1], h = /\sheight="([\d.]+)/.exec(root[1])?.[1];
            return w && h ? `0 0 ${w} ${h}` : "0 0 24 24";
        })();
        let id = prefix + stem(f.name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        while (ids.includes(id)) id += "-2";
        ids.push(id);
        const inner = optimizeSvg(`<svg>${root[2]}</svg>`, { keepIds: true }).replace(/^<svg>|<\/svg>$/g, "");
        symbols.push(`  <symbol id="${id}" viewBox="${viewBox}">${inner}</symbol>`);
    }
    const sprite = `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${symbols.join("\n")}\n</svg>\n`;
    const usage = ids.map((id) => `<svg width="24" height="24"><use href="sprite.svg#${id}"/></svg>`).join("\n");
    return { text: `${ids.length} symbols.\n\nUse them like this:\n${usage}`, files: [{ name: "sprite.svg", bytes: strToU8(sprite), mime: "image/svg+xml" }] };
}

/* ---------- rasterise (browser only) ---------- */

export async function rasterizeSvg(files: SvgFile[], fields: Fields = {}, format: "png" | "jpeg" | "webp" = "png"): Promise<SvgResult> {
    if (!files.length) throw new Error("Choose an SVG file.");
    const out: NonNullable<SvgResult["files"]> = [];
    const scale = Math.max(0.1, Math.min(16, Number(fields.scale ?? 2) || 2));
    const widthOverride = Number(fields.width ?? 0);
    for (const f of files) {
        let svg = strFromU8(f.bytes);
        if (!/<svg\b/i.test(svg)) throw new Error(`${f.name} is not an SVG file.`);
        if (!/xmlns=/.test(svg)) svg = svg.replace(/<svg\b/i, '<svg xmlns="http://www.w3.org/2000/svg"');
        const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
        try {
            const img = new Image();
            img.decoding = "async";
            await new Promise<void>((ok, bad) => {
                img.onload = () => ok();
                img.onerror = () => bad(new Error(`${f.name} could not be rendered. Check that it is valid SVG.`));
                img.src = url;
            });
            const vb = /viewBox="[\d.\s-]*?([\d.]+)\s+([\d.]+)"/.exec(svg);
            const baseW = img.naturalWidth || (vb ? Number(vb[1]) : 300), baseH = img.naturalHeight || (vb ? Number(vb[2]) : 150);
            const w = Math.round(widthOverride > 0 ? widthOverride : baseW * scale);
            const h = Math.round((w / baseW) * baseH);
            if (w * h > 40_000_000) throw new Error("The output would be larger than 40 megapixels; lower the scale.");
            const canvas = document.createElement("canvas");
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext("2d")!;
            if (format === "jpeg" || fields.background) {
                ctx.fillStyle = /^#[0-9a-f]{6}$/i.test(fields.background ?? "") ? fields.background : "#ffffff";
                ctx.fillRect(0, 0, w, h);
            }
            ctx.drawImage(img, 0, 0, w, h);
            const mime = `image/${format}`;
            const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, mime, format === "png" ? undefined : Number(fields.quality ?? 92) / 100));
            if (!blob || blob.type !== mime) throw new Error(`This browser cannot export ${format.toUpperCase()}.`);
            out.push({ name: `${stem(f.name)}.${format === "jpeg" ? "jpg" : format}`, bytes: new Uint8Array(await blob.arrayBuffer()), mime });
        } finally {
            URL.revokeObjectURL(url);
        }
    }
    return { text: out.map((o) => `${o.name}: ${o.bytes.length.toLocaleString("en-US")} bytes`).join("\n"), files: out };
}

export const svgToPng = (files: SvgFile[], fields: Fields) => rasterizeSvg(files, fields, "png");
export const svgToJpg = (files: SvgFile[], fields: Fields) => rasterizeSvg(files, fields, "jpeg");
export const svgToWebp = (files: SvgFile[], fields: Fields) => rasterizeSvg(files, fields, "webp");
