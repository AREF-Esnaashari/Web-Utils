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

/* ---------- SVG to React component ---------- */

interface SvgNode {
    tag: string;
    attrs: [string, string][];
    children: (SvgNode | string)[];
}

const REACT_ATTRS: Record<string, string> = {
    class: "className",
    for: "htmlFor",
    tabindex: "tabIndex",
    "xlink:href": "xlinkHref",
    "xml:space": "xmlSpace",
    "xml:lang": "xmlLang",
    "xml:base": "xmlBase",
    "xmlns:xlink": "xmlnsXlink",
};

function decodeEntities(s: string): string {
    return s.replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (m, e: string) => {
        const k = e.toLowerCase();
        if (k[0] === "#") {
            const code = k[1] === "x" ? parseInt(k.slice(2), 16) : parseInt(k.slice(1), 10);
            return Number.isFinite(code) && code <= 0x10ffff ? String.fromCodePoint(code) : m;
        }
        return { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" }[k] ?? m;
    });
}

/** Parse SVG markup into a small element tree. Throws on unbalanced tags or a non-svg root. */
function parseSvgTree(svg: string): SvgNode {
    const src = svg
        .replace(/^\uFEFF/, "")
        .replace(/<\?[\s\S]*?\?>/g, "")
        .replace(/<!DOCTYPE[^[>]*(\[[\s\S]*?\])?\s*>/gi, "")
        .replace(/<!--[\s\S]*?-->/g, "");
    const root: SvgNode = { tag: "#root", attrs: [], children: [] };
    const stack: SvgNode[] = [root];
    const token = /<!\[CDATA\[([\s\S]*?)\]\]>|<\/([A-Za-z][\w:.-]*)\s*>|<([A-Za-z][\w:.-]*)((?:\s+[^\s=/>]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)\s*(\/?)>|([^<]+)|(<)/g;
    for (const m of src.matchAll(token)) {
        const parent = stack[stack.length - 1];
        if (m[1] !== undefined) parent.children.push(m[1]);
        else if (m[2]) {
            if (stack.length === 1 || parent.tag !== m[2]) throw new Error(`Unexpected closing tag </${m[2]}>. Check that the SVG is well formed.`);
            stack.pop();
        } else if (m[3]) {
            const attrs: [string, string][] = [];
            for (const a of (m[4] ?? "").matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/g)) {
                attrs.push([a[1], decodeEntities(a[2] ?? a[3] ?? "")]);
            }
            const node: SvgNode = { tag: m[3], attrs, children: [] };
            parent.children.push(node);
            if (!m[5]) stack.push(node);
        } else if (m[6] !== undefined) parent.children.push(decodeEntities(m[6]));
        else throw new Error("The SVG contains a stray '<'. Check that the SVG is well formed.");
    }
    if (stack.length > 1) throw new Error(`Missing closing tag for <${stack[stack.length - 1].tag}>. Check that the SVG is well formed.`);
    const elements = root.children.filter((c): c is SvgNode => typeof c !== "string");
    if (root.children.some((c) => typeof c === "string" && c.trim())) throw new Error("Text found outside the <svg> element.");
    if (elements.length !== 1 || elements[0].tag.replace(/^\w+:/, "") !== "svg") throw new Error("The file must contain a single <svg> root element.");
    return elements[0];
}

function reactAttrName(name: string): string {
    if (/^(aria|data)-/.test(name)) return name;
    return REACT_ATTRS[name] ?? name.replace(/[-:]([a-z])/g, (_, c: string) => c.toUpperCase());
}

function styleObject(style: string): string {
    const entries = style
        .split(";")
        .map((part) => {
            const i = part.indexOf(":");
            if (i === -1) return null;
            const prop = part.slice(0, i).trim();
            const value = part.slice(i + 1).trim();
            if (!prop || !value) return null;
            const key = prop.startsWith("--") ? JSON.stringify(prop) : prop.toLowerCase().replace(/^-ms-/, "ms-").replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
            return `${key}: ${JSON.stringify(value)}`;
        })
        .filter(Boolean);
    return `{{ ${entries.join(", ")} }}`;
}

const UNSAFE_TAGS = new Set(["script"]);

function jsxAttr(name: string, value: string): string | null {
    // Namespace declarations are implied by JSX, and inline event handlers or javascript: URLs are dropped.
    if (name === "xmlns" || (name.startsWith("xmlns:") && name !== "xmlns:xlink")) return null;
    if (/^on/i.test(name)) return null;
    if (/(^|:)href$/i.test(name) && /^\s*javascript:/i.test(value)) return null;
    if (name === "style") return `style=${styleObject(value)}`;
    const key = reactAttrName(name);
    return /["\\{}\n]/.test(value) ? `${key}={${JSON.stringify(value)}}` : `${key}="${value}"`;
}

function nodeToJsx(node: SvgNode, depth: number, rootProps: string | null): string[] {
    const pad = "  ".repeat(depth);
    const attrs = node.attrs.map(([k, v]) => jsxAttr(k, v)).filter((a): a is string => a !== null);
    if (rootProps) attrs.push(rootProps);
    const open = `${pad}<${node.tag}${attrs.length ? " " + attrs.join(" ") : ""}`;
    const children: string[] = [];
    for (const child of node.children) {
        if (typeof child === "string") {
            const text = node.tag === "style" ? child.trim() : child.replace(/\s+/g, " ").trim();
            if (text) children.push(`${pad}  {${JSON.stringify(text)}}`);
        } else if (!UNSAFE_TAGS.has(child.tag)) {
            children.push(...nodeToJsx(child, depth + 1, null));
        }
    }
    if (!children.length) return [`${open} />`];
    return [`${open}>`, ...children, `${pad}</${node.tag}>`];
}

/** Convert SVG markup into the source of a React function component that spreads its props onto the root <svg>. */
export function svgToReact(svg: string, opts: { componentName?: string; typescript?: boolean } = {}): string {
    const name = (opts.componentName ?? "").trim() || "SvgIcon";
    if (!/^[A-Z][A-Za-z0-9]*$/.test(name)) throw new Error("The component name must start with an uppercase letter and use only letters and digits.");
    const tree = parseSvgTree(svg);
    const typescript = opts.typescript ?? true;
    const jsx = nodeToJsx(tree, 2, "{...props}").join("\n");
    const signature = typescript ? `props: SVGProps<SVGSVGElement>` : "props";
    return [
        ...(typescript ? ['import type { SVGProps } from "react";', ""] : []),
        `export default function ${name}(${signature}) {`,
        "  return (",
        jsx,
        "  );",
        "}",
        "",
    ].join("\n");
}

export function svgToReactComponent(files: SvgFile[], fields: Fields = {}): SvgResult {
    if (files.length !== 1) throw new Error("Choose one SVG file.");
    const typescript = fields.language !== "jsx";
    const text = svgToReact(strFromU8(files[0].bytes), { componentName: fields.componentName, typescript });
    return { text };
}

/* ---------- sprites ---------- */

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
