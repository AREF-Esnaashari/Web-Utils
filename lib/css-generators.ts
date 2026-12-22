/**
 * DOM-free CSS and SVG generators for the CssPreviewTool kit. Each generator
 * turns raw field strings into copyable CSS (or SVG) plus declarations used to
 * style the live preview. User colours and lengths are validated so nothing
 * but well-formed values reaches the generated CSS.
 */

export type CssGeneratorResult =
    | {
          ok: true;
          css: string;
          /** Declarations applied to the preview element. */
          preview?: string;
          /** Declarations for child boxes inside the preview (grids, loaders). */
          children?: string[];
          /** Text shown inside the preview element. */
          text?: string;
          /** Extra stylesheet (e.g. @keyframes); __SCOPE__ is replaced with the preview class. */
          sheet?: string;
          /** Generated SVG markup shown as an image. */
          svg?: string;
          /** Declarations for the preview stage background. */
          stage?: string;
          note?: string;
      }
    | { ok: false; error: string };

type Fields = Record<string, string>;

/** "a: b; c: d" to a React style object (kebab-case to camelCase, custom properties kept). */
export function declarationsToStyle(decls: string): Record<string, string> {
    const style: Record<string, string> = {};
    for (const part of decls.split(/;(?![^(]*\))/)) {
        const idx = part.indexOf(":");
        if (idx < 0) continue;
        const prop = part.slice(0, idx).trim();
        const value = part.slice(idx + 1).trim();
        if (!prop || !value) continue;
        style[prop.startsWith("--") ? prop : prop.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase()).replace(/^Webkit/, "Webkit")] = value;
    }
    return style;
}

function wrap(fn: () => Exclude<CssGeneratorResult, { ok: false }> | Omit<Exclude<CssGeneratorResult, { ok: false }>, "ok">): CssGeneratorResult {
    try {
        return { ok: true, ...fn() } as CssGeneratorResult;
    } catch (error) {
        return { ok: false, error: (error as Error).message };
    }
}

export function color(fields: Fields, key: string, label: string): string {
    const v = (fields[key] ?? "").trim();
    if (/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(v)) return v.toLowerCase();
    if (/^(rgb|hsl|oklch)a?\([\d\s.,%/-]+\)$/i.test(v)) return v;
    if (/^[a-z]{3,20}$/i.test(v)) return v.toLowerCase();
    throw new Error(`${label} must be a colour like #3b82f6, rgb(59 130 246) or a CSS colour name.`);
}

function n(fields: Fields, key: string, label: string, min: number, max: number): number {
    const raw = (fields[key] ?? "").trim();
    const v = Number(raw);
    if (raw === "" || !Number.isFinite(v)) throw new Error(`${label} must be a number.`);
    if (v < min || v > max) throw new Error(`${label} must be from ${min} to ${max}.`);
    return v;
}

const on = (fields: Fields, key: string) => fields[key] === "true";

function hexToRgb(hex: string): [number, number, number] | null {
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex);
    if (!m) return null;
    const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
}

function alpha(c: string, a: number): string {
    const rgb = hexToRgb(c);
    return rgb ? `rgb(${rgb.join(" ")} / ${Number(a.toFixed(2))})` : c;
}

function shade(c: string, amount: number): string {
    const rgb = hexToRgb(c);
    if (!rgb) return c;
    const out = rgb.map((v) => Math.max(0, Math.min(255, Math.round(amount >= 0 ? v + (255 - v) * amount : v * (1 + amount)))));
    return `#${out.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

const block = (selector: string, decls: string) => `${selector} {\n${decls.split(/;(?![^(]*\))/).map((d) => d.trim()).filter(Boolean).map((d) => `    ${d};`).join("\n")}\n}`;
const BOX = "width: 200px; height: 140px; border-radius: 12px";

// ---------------------------------------------------------------- Shadows and borders

export function boxShadow(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const x = n(f, "x", "Horizontal offset", -100, 100);
        const y = n(f, "y", "Vertical offset", -100, 100);
        const blur = n(f, "blur", "Blur", 0, 200);
        const spread = n(f, "spread", "Spread", -100, 100);
        const c = alpha(color(f, "color", "Shadow colour"), n(f, "opacity", "Opacity", 0, 100) / 100);
        const shadow = `${on(f, "inset") ? "inset " : ""}${x}px ${y}px ${blur}px ${spread}px ${c}`;
        const decl = `box-shadow: ${shadow}`;
        return { css: block(".box", decl), preview: `${BOX}; background: ${color(f, "box", "Box colour")}; ${decl}`, stage: `background: ${color(f, "background", "Background")}` };
    });
}

export function textShadow(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const c = alpha(color(f, "color", "Shadow colour"), n(f, "opacity", "Opacity", 0, 100) / 100);
        const shadow = `${n(f, "x", "Horizontal offset", -50, 50)}px ${n(f, "y", "Vertical offset", -50, 50)}px ${n(f, "blur", "Blur", 0, 100)}px ${c}`;
        const decl = `text-shadow: ${shadow}`;
        return { css: block(".text", decl), preview: `font-size: 56px; font-weight: 800; color: ${color(f, "text", "Text colour")}; ${decl}`, text: (f.sample ?? "").trim() || "Shadow", stage: `background: ${color(f, "background", "Background")}` };
    });
}

export function borderRadius(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const unit = f.unit === "%" ? "%" : "px";
        const max = unit === "%" ? 50 : 200;
        const [tl, tr, br, bl] = ["tl", "tr", "br", "bl"].map((k, i) => n(f, k, ["Top left", "Top right", "Bottom right", "Bottom left"][i], 0, max));
        const value = tl === tr && tr === br && br === bl ? `${tl}${unit}` : `${tl}${unit} ${tr}${unit} ${br}${unit} ${bl}${unit}`;
        const decl = `border-radius: ${value}`;
        return { css: block(".box", decl), preview: `width: 220px; height: 160px; background: ${color(f, "color", "Box colour")}; ${decl}` };
    });
}

export function dashedBorder(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const c = color(f, "color", "Border colour");
        const w = n(f, "width", "Border width", 1, 20);
        const dash = n(f, "dash", "Dash length", 1, 100);
        const gap = n(f, "gap", "Gap", 1, 100);
        const r = n(f, "radius", "Corner radius", 0, 100);
        const enc = encodeURIComponent(c);
        const svg = `url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='${r}' ry='${r}' stroke='${enc}' stroke-width='${w * 2}' stroke-dasharray='${dash}%2c ${gap}' stroke-linecap='${f.cap === "round" ? "round" : "square"}'/%3e%3c/svg%3e")`;
        const decl = `background-image: ${svg}; border-radius: ${r}px`;
        return { css: block(".box", decl), preview: `width: 240px; height: 150px; ${decl}`, note: "An SVG background gives full control over dash length and gap, which border-style: dashed cannot." };
    });
}

export function cssTriangle(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const w = n(f, "width", "Width", 2, 400);
        const h = n(f, "height", "Height", 2, 400);
        const c = color(f, "color", "Colour");
        const dir = f.direction || "up";
        const half = w / 2;
        const map: Record<string, string> = {
            up: `border-left: ${half}px solid transparent; border-right: ${half}px solid transparent; border-bottom: ${h}px solid ${c}`,
            down: `border-left: ${half}px solid transparent; border-right: ${half}px solid transparent; border-top: ${h}px solid ${c}`,
            left: `border-top: ${h / 2}px solid transparent; border-bottom: ${h / 2}px solid transparent; border-right: ${w}px solid ${c}`,
            right: `border-top: ${h / 2}px solid transparent; border-bottom: ${h / 2}px solid transparent; border-left: ${w}px solid ${c}`,
        };
        const decl = `width: 0; height: 0; ${map[dir] ?? map.up}`;
        return { css: block(".triangle", decl), preview: decl };
    });
}

// ---------------------------------------------------------------- Gradients and backgrounds

function stops(f: Fields, count: number): string[] {
    const out: string[] = [];
    for (let i = 1; i <= count; i++) {
        if (!(f[`c${i}`] ?? "").trim()) continue;
        out.push(`${color(f, `c${i}`, `Colour ${i}`)} ${n(f, `p${i}`, `Stop ${i} position`, 0, 100)}%`);
    }
    if (out.length < 2) throw new Error("Use at least two colours.");
    return out;
}

export function cssGradient(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const type = f.type || "linear";
        const list = stops(f, 4).join(", ");
        const angle = n(f, "angle", "Angle", 0, 360);
        const value = type === "radial" ? `radial-gradient(${f.shape === "ellipse" ? "ellipse" : "circle"} at center, ${list})` : type === "conic" ? `conic-gradient(from ${angle}deg at center, ${list})` : `linear-gradient(${angle}deg, ${list})`;
        const decl = `background: ${value}`;
        return { css: block(".gradient", decl), preview: `width: 100%; min-width: 260px; height: 200px; border-radius: 12px; ${decl}` };
    });
}

export function gradientText(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const list = stops(f, 3).join(", ");
        const decl = `background: linear-gradient(${n(f, "angle", "Angle", 0, 360)}deg, ${list}); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent`;
        return { css: block(".gradient-text", decl), preview: `font-size: 60px; font-weight: 900; line-height: 1.1; ${decl}`, text: (f.sample ?? "").trim() || "Gradient" };
    });
}

export function meshGradient(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const base = color(f, "base", "Base colour");
        const spots = [1, 2, 3, 4].map((i) => [color(f, `c${i}`, `Colour ${i}`), ["0% 0%", "100% 0%", "100% 100%", "0% 100%"][i - 1]] as const);
        const size = n(f, "size", "Blob size", 20, 100);
        const layers = spots.map(([c, pos]) => `radial-gradient(at ${pos}, ${c} 0px, transparent ${size}%)`).join(", ");
        const decl = `background-color: ${base}; background-image: ${layers}`;
        return { css: block(".mesh", decl), preview: `width: 100%; min-width: 260px; height: 220px; border-radius: 12px; ${decl}` };
    });
}

export function backgroundPattern(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const a = color(f, "color", "Pattern colour");
        const b = color(f, "background", "Background colour");
        const s = n(f, "size", "Size", 4, 200);
        const kind = f.pattern || "dots";
        const patterns: Record<string, string> = {
            dots: `background-color: ${b}; background-image: radial-gradient(${a} ${Math.max(1, s / 10)}px, transparent ${Math.max(1, s / 10)}px); background-size: ${s}px ${s}px`,
            grid: `background-color: ${b}; background-image: linear-gradient(${a} 1px, transparent 1px), linear-gradient(90deg, ${a} 1px, transparent 1px); background-size: ${s}px ${s}px`,
            stripes: `background: repeating-linear-gradient(45deg, ${a}, ${a} ${s / 4}px, ${b} ${s / 4}px, ${b} ${s / 2}px)`,
            checkerboard: `background-color: ${b}; background-image: repeating-conic-gradient(${a} 0% 25%, transparent 0% 50%); background-size: ${s}px ${s}px`,
            zigzag: `background-color: ${b}; background-image: linear-gradient(135deg, ${a} 25%, transparent 25%), linear-gradient(225deg, ${a} 25%, transparent 25%), linear-gradient(45deg, ${a} 25%, transparent 25%), linear-gradient(315deg, ${a} 25%, ${b} 25%); background-position: ${s / 2}px 0, ${s / 2}px 0, 0 0, 0 0; background-size: ${s}px ${s}px`,
            diagonal: `background-color: ${b}; background-image: repeating-linear-gradient(-45deg, ${a} 0 1px, transparent 1px ${s / 2}px)`,
            cross: `background-color: ${b}; background-image: radial-gradient(circle, transparent 20%, ${b} 20%, ${b} 80%, transparent 80%), linear-gradient(${a} 2px, transparent 2px), linear-gradient(90deg, ${a} 2px, transparent 2px); background-size: ${s}px ${s}px`,
        };
        const decl = patterns[kind] ?? patterns.dots;
        return { css: block(".pattern", decl), preview: `width: 100%; min-width: 260px; height: 220px; border-radius: 12px; ${decl}` };
    });
}

export function cssNoise(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const freq = n(f, "frequency", "Grain size", 1, 100) / 100;
        const opacity = n(f, "opacity", "Opacity", 0, 100) / 100;
        const octaves = n(f, "octaves", "Detail", 1, 6);
        const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='${f.type === "turbulence" ? "turbulence" : "fractalNoise"}' baseFrequency='${freq}' numOctaves='${octaves}' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='${opacity}'/></svg>`;
        const url = `url("data:image/svg+xml,${svg.replace(/</g, "%3C").replace(/>/g, "%3E").replace(/"/g, "'")}")`;
        const decl = `background-color: ${color(f, "background", "Base colour")}; background-image: ${url}`;
        return { css: block(".noise", decl), preview: `width: 100%; min-width: 260px; height: 220px; border-radius: 12px; ${decl}`, note: "The grain is an SVG feTurbulence filter, so it scales without a bitmap file." };
    });
}

export function noiseTexture(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const size = n(f, "size", "Tile size (px)", 32, 1024);
        const freq = n(f, "frequency", "Grain size", 1, 100) / 100;
        const octaves = n(f, "octaves", "Detail", 1, 6);
        const c = color(f, "color", "Base colour");
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><filter id="noise"><feTurbulence type="${f.type === "turbulence" ? "turbulence" : "fractalNoise"}" baseFrequency="${freq}" numOctaves="${octaves}" seed="${n(f, "seed", "Seed", 0, 9999)}" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="${n(f, "opacity", "Opacity", 0, 100) / 100}"/></feComponentTransfer></filter><rect width="100%" height="100%" fill="${c}"/><rect width="100%" height="100%" filter="url(#noise)"/></svg>`;
        return { css: "", svg, note: "Download the SVG and use it as a tiling background-image." };
    });
}

export function backgroundGenerator(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const style = f.style || "aurora";
        const [a, b, c] = ["c1", "c2", "c3"].map((k, i) => color(f, k, `Colour ${i + 1}`));
        const map: Record<string, string> = {
            aurora: `background-color: ${a}; background-image: radial-gradient(at 20% 20%, ${b} 0, transparent 50%), radial-gradient(at 80% 30%, ${c} 0, transparent 50%), radial-gradient(at 50% 90%, ${b} 0, transparent 45%)`,
            sunset: `background: linear-gradient(180deg, ${a} 0%, ${b} 55%, ${c} 100%)`,
            spotlight: `background: radial-gradient(circle at 50% 0%, ${b}, ${a} 70%)`,
            duotone: `background: linear-gradient(135deg, ${a} 0 50%, ${b} 50% 100%)`,
            waves: `background-color: ${a}; background-image: radial-gradient(circle at 100% 150%, ${a} 24%, ${b} 24%, ${b} 28%, ${a} 28%, ${a} 36%, ${b} 36%, ${b} 40%, transparent 40%), radial-gradient(circle at 0 150%, ${a} 24%, ${c} 24%, ${c} 28%, ${a} 28%, ${a} 36%, ${c} 36%, ${c} 40%, transparent 40%); background-size: 100px 50px`,
        };
        const decl = map[style] ?? map.aurora;
        return { css: block(".background", decl), preview: `width: 100%; min-width: 260px; height: 220px; border-radius: 12px; ${decl}` };
    });
}

// ---------------------------------------------------------------- Surfaces

export function glassmorphism(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const blur = n(f, "blur", "Blur", 0, 40);
        const t = n(f, "transparency", "Transparency", 0, 100) / 100;
        const c = color(f, "color", "Glass colour");
        const decl = `background: ${alpha(c, t)}; backdrop-filter: blur(${blur}px) saturate(${n(f, "saturation", "Saturation", 100, 200)}%); -webkit-backdrop-filter: blur(${blur}px) saturate(${n(f, "saturation", "Saturation", 100, 200)}%); border: 1px solid ${alpha(c, Math.min(1, t + 0.15))}; border-radius: ${n(f, "radius", "Corner radius", 0, 60)}px; box-shadow: 0 8px 32px rgb(0 0 0 / 0.18)`;
        return { css: block(".glass", decl), preview: `width: 240px; height: 160px; ${decl}`, stage: "background: linear-gradient(135deg, #f97316, #ec4899 45%, #6366f1)" };
    });
}

export function neumorphism(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const base = color(f, "color", "Surface colour");
        if (!hexToRgb(base)) throw new Error("Surface colour must be a 3- or 6-digit hex colour.");
        const d = n(f, "distance", "Distance", 1, 50);
        const blur = n(f, "blur", "Blur", 0, 100);
        const k = n(f, "intensity", "Intensity", 1, 60) / 100;
        const [dark, light] = [shade(base, -k), shade(base, k)];
        const shape = f.shape || "flat";
        const bg = shape === "concave" ? `linear-gradient(145deg, ${shade(base, -k / 3)}, ${shade(base, k / 3)})` : shape === "convex" ? `linear-gradient(145deg, ${shade(base, k / 3)}, ${shade(base, -k / 3)})` : base;
        const shadow = shape === "pressed" ? `inset ${d}px ${d}px ${blur}px ${dark}, inset -${d}px -${d}px ${blur}px ${light}` : `${d}px ${d}px ${blur}px ${dark}, -${d}px -${d}px ${blur}px ${light}`;
        const decl = `border-radius: ${n(f, "radius", "Corner radius", 0, 100)}px; background: ${bg}; box-shadow: ${shadow}`;
        return { css: block(".neumorphic", decl), preview: `width: 180px; height: 180px; ${decl}`, stage: `background: ${base}` };
    });
}

export function neoBrutalism(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const border = color(f, "border", "Border colour");
        const o = n(f, "offset", "Shadow offset", 0, 30);
        const decl = `background: ${color(f, "color", "Fill colour")}; color: ${border}; border: ${n(f, "width", "Border width", 1, 10)}px solid ${border}; border-radius: ${n(f, "radius", "Corner radius", 0, 40)}px; box-shadow: ${o}px ${o}px 0 0 ${border}; padding: 18px 28px; font-weight: 800; font-size: 20px`;
        return { css: block(".brutal", decl), preview: decl, text: (f.sample ?? "").trim() || "Click me", stage: `background: ${color(f, "background", "Background")}` };
    });
}

export function cssButton(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const bg = color(f, "background", "Button colour");
        const fg = color(f, "color", "Text colour");
        const style = f.style || "solid";
        const radius = n(f, "radius", "Corner radius", 0, 50);
        const py = n(f, "paddingY", "Vertical padding", 2, 40);
        const px = n(f, "paddingX", "Horizontal padding", 4, 80);
        const base = `display: inline-flex; align-items: center; justify-content: center; padding: ${py}px ${px}px; font-size: ${n(f, "fontSize", "Font size", 10, 32)}px; font-weight: 600; border-radius: ${radius}px; cursor: pointer; transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease`;
        const looks: Record<string, string> = {
            solid: `background: ${bg}; color: ${fg}; border: none; box-shadow: 0 4px 14px ${alpha(bg, 0.35)}`,
            outline: `background: transparent; color: ${bg}; border: 2px solid ${bg}`,
            gradient: `background: linear-gradient(135deg, ${bg}, ${shade(bg, 0.35)}); color: ${fg}; border: none`,
            soft: `background: ${alpha(bg, 0.15)}; color: ${bg}; border: none`,
        };
        const decl = `${base}; ${looks[style] ?? looks.solid}`;
        const css = `${block(".button", decl)}\n\n.button:hover {\n    transform: translateY(-1px);\n    filter: brightness(1.05);\n}\n\n.button:focus-visible {\n    outline: 3px solid ${alpha(bg, 0.5)};\n    outline-offset: 2px;\n}`;
        return { css, preview: decl, text: (f.label ?? "").trim() || "Get started" };
    });
}

export function scrollbarStyle(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const thumb = color(f, "thumb", "Thumb colour");
        const track = color(f, "track", "Track colour");
        const w = n(f, "width", "Width", 2, 30);
        const r = n(f, "radius", "Thumb radius", 0, 15);
        const css = `.scroll {\n    scrollbar-width: ${w <= 8 ? "thin" : "auto"};\n    scrollbar-color: ${thumb} ${track};\n}\n\n.scroll::-webkit-scrollbar {\n    width: ${w}px;\n    height: ${w}px;\n}\n\n.scroll::-webkit-scrollbar-track {\n    background: ${track};\n}\n\n.scroll::-webkit-scrollbar-thumb {\n    background: ${thumb};\n    border-radius: ${r}px;\n}\n\n.scroll::-webkit-scrollbar-thumb:hover {\n    background: ${shade(thumb, -0.15)};\n}`;
        const sheet = css.replace(/\.scroll/g, ".__SCOPE__");
        return { css, sheet, preview: "width: 260px; height: 180px; overflow: auto; border: 1px solid #8884; border-radius: 8px; padding: 12px; font-size: 13px; line-height: 1.6", text: "Scroll this box to see the styled scrollbar. ".repeat(18) };
    });
}

export function clipPath(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const shapes: Record<string, string> = {
            triangle: "polygon(50% 0%, 0% 100%, 100% 100%)",
            rhombus: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
            pentagon: "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
            hexagon: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
            octagon: "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
            star: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
            arrow: "polygon(0% 20%, 60% 20%, 60% 0%, 100% 50%, 60% 100%, 60% 80%, 0% 80%)",
            chevron: "polygon(75% 0%, 100% 50%, 75% 100%, 0% 100%, 25% 50%, 0% 0%)",
            message: "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)",
            circle: "circle(50% at 50% 50%)",
            ellipse: "ellipse(50% 35% at 50% 50%)",
            inset: "inset(10% 10% 10% 10% round 16px)",
        };
        const custom = (f.custom ?? "").trim();
        let value = shapes[f.shape || "hexagon"] ?? shapes.hexagon;
        if (custom) {
            const points = custom.split(/[,\n]/).map((p) => p.trim()).filter(Boolean);
            if (points.length < 3 || points.some((p) => !/^-?\d+(\.\d+)?%?\s+-?\d+(\.\d+)?%?$/.test(p))) throw new Error("Custom points must be at least three 'x y' pairs like 0% 0%, 100% 0%, 50% 100%.");
            value = `polygon(${points.map((p) => p.split(/\s+/).map((v) => (v.endsWith("%") ? v : `${v}%`)).join(" ")).join(", ")})`;
        }
        const decl = `clip-path: ${value}`;
        return { css: block(".shape", decl), preview: `width: 220px; height: 220px; background: linear-gradient(135deg, ${color(f, "c1", "Colour 1")}, ${color(f, "c2", "Colour 2")}); ${decl}` };
    });
}

// ---------------------------------------------------------------- Animation

export function cssLoader(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const c = color(f, "color", "Colour");
        const s = n(f, "size", "Size", 16, 160);
        const speed = n(f, "speed", "Duration (s)", 0.2, 5);
        const type = f.type || "spinner";
        let decl: string;
        let keyframes: string;
        let children: string[] | undefined;
        if (type === "dots") {
            decl = `display: flex; gap: ${s / 6}px`;
            children = [0, 1, 2].map((i) => `width: ${s / 3}px; height: ${s / 3}px; border-radius: 50%; background: ${c}; animation: wu-bounce ${speed}s ${i * (speed / 6)}s infinite ease-in-out both`);
            keyframes = `@keyframes wu-bounce {\n    0%, 80%, 100% { transform: scale(0); }\n    40% { transform: scale(1); }\n}`;
        } else if (type === "pulse") {
            decl = `width: ${s}px; height: ${s}px; border-radius: 50%; background: ${c}; animation: wu-pulse ${speed}s infinite ease-in-out`;
            keyframes = `@keyframes wu-pulse {\n    0% { transform: scale(0.6); opacity: 1; }\n    100% { transform: scale(1.2); opacity: 0; }\n}`;
        } else if (type === "bars") {
            decl = `display: flex; gap: ${s / 10}px; align-items: center; height: ${s}px`;
            children = [0, 1, 2, 3].map((i) => `width: ${s / 8}px; height: 100%; background: ${c}; animation: wu-bars ${speed}s ${i * (speed / 8)}s infinite ease-in-out`);
            keyframes = `@keyframes wu-bars {\n    0%, 40%, 100% { transform: scaleY(0.4); }\n    20% { transform: scaleY(1); }\n}`;
        } else {
            decl = `width: ${s}px; height: ${s}px; border: ${Math.max(2, s / 8)}px solid ${alpha(c, 0.2)}; border-top-color: ${c}; border-radius: 50%; animation: wu-spin ${speed}s linear infinite`;
            keyframes = `@keyframes wu-spin {\n    to { transform: rotate(360deg); }\n}`;
        }
        const css = children ? `${block(".loader", decl)}\n\n${block(".loader > span", children[0].replace(/animation: ([\w-]+) ([\d.]+s) [\d.]+s/, "animation: $1 $2"))}\n\n${children.map((_, i) => `.loader > span:nth-child(${i + 1}) { animation-delay: ${Number((i * (speed / (type === "dots" ? 6 : 8))).toFixed(3))}s; }`).join("\n")}\n\n${keyframes}` : `${block(".loader", decl)}\n\n${keyframes}`;
        return { css, preview: decl, children, sheet: keyframes, note: children ? `Markup: <div class="loader">${"<span></span>".repeat(children.length)}</div>` : 'Markup: <div class="loader" role="status" aria-label="Loading"></div>' };
    });
}

const EASINGS: Record<string, string> = { ease: "ease", linear: "linear", "ease-in": "ease-in", "ease-out": "ease-out", "ease-in-out": "ease-in-out", spring: "cubic-bezier(0.34, 1.56, 0.64, 1)" };

export function cssKeyframes(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const preset = f.preset || "fade-in";
        const name = ((f.name ?? "").trim() || preset).replace(/[^a-zA-Z0-9_-]/g, "-");
        const presets: Record<string, string> = {
            "fade-in": "from { opacity: 0; }\n    to { opacity: 1; }",
            "slide-up": "from { opacity: 0; transform: translateY(24px); }\n    to { opacity: 1; transform: translateY(0); }",
            "zoom-in": "from { opacity: 0; transform: scale(0.8); }\n    to { opacity: 1; transform: scale(1); }",
            bounce: "0%, 20%, 50%, 80%, 100% { transform: translateY(0); }\n    40% { transform: translateY(-30px); }\n    60% { transform: translateY(-15px); }",
            shake: "0%, 100% { transform: translateX(0); }\n    20%, 60% { transform: translateX(-8px); }\n    40%, 80% { transform: translateX(8px); }",
            spin: "to { transform: rotate(360deg); }",
            pulse: "0%, 100% { transform: scale(1); }\n    50% { transform: scale(1.08); }",
            wiggle: "0%, 100% { transform: rotate(-3deg); }\n    50% { transform: rotate(3deg); }",
        };
        const body = presets[preset] ?? presets["fade-in"];
        const duration = n(f, "duration", "Duration (s)", 0.1, 10);
        const iterations = f.iterations === "infinite" ? "infinite" : String(n(f, "iterations", "Repeat count", 1, 100));
        const easing = EASINGS[f.easing || "ease"] ?? "ease";
        const keyframes = `@keyframes ${name} {\n    ${body}\n}`;
        const decl = `animation: ${name} ${duration}s ${easing} ${n(f, "delay", "Delay (s)", 0, 10)}s ${iterations} ${f.fill === "none" ? "none" : "both"}${f.direction && f.direction !== "normal" ? ` ${f.direction}` : ""}`;
        return { css: `${keyframes}\n\n${block(".animated", decl)}`, sheet: keyframes, preview: `width: 120px; height: 120px; border-radius: 16px; background: ${color(f, "color", "Box colour")}; ${decl}`, note: "Edit any value to restart the preview." };
    });
}

export function cubicBezier(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const x1 = n(f, "x1", "x1", 0, 1);
        const y1 = n(f, "y1", "y1", -1, 2);
        const x2 = n(f, "x2", "x2", 0, 1);
        const y2 = n(f, "y2", "y2", -1, 2);
        const value = `cubic-bezier(${x1}, ${y1}, ${x2}, ${y2})`;
        const sx = (x: number) => 20 + x * 260;
        const sy = (y: number) => 280 - (y + 0.5) * 130;
        const pts: string[] = [];
        for (let t = 0; t <= 1.0001; t += 0.02) {
            const bx = 3 * (1 - t) ** 2 * t * x1 + 3 * (1 - t) * t * t * x2 + t ** 3;
            const by = 3 * (1 - t) ** 2 * t * y1 + 3 * (1 - t) * t * t * y2 + t ** 3;
            pts.push(`${sx(bx).toFixed(1)},${sy(by).toFixed(1)}`);
        }
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect width="300" height="300" fill="#fff"/><rect x="20" y="85" width="260" height="130" fill="none" stroke="#ddd"/><line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(x1)}" y2="${sy(y1)}" stroke="#f59e0b" stroke-width="2"/><line x1="${sx(1)}" y1="${sy(1)}" x2="${sx(x2)}" y2="${sy(y2)}" stroke="#f59e0b" stroke-width="2"/><polyline points="${pts.join(" ")}" fill="none" stroke="#3b82f6" stroke-width="3"/><circle cx="${sx(x1)}" cy="${sy(y1)}" r="6" fill="#f59e0b"/><circle cx="${sx(x2)}" cy="${sy(y2)}" r="6" fill="#f59e0b"/></svg>`;
        return { css: block(".element", `transition: transform ${n(f, "duration", "Duration (s)", 0.1, 5)}s ${value}`), svg, note: `Timing function: ${value}. The curve shows progress (up) against time (right).` };
    });
}

// ---------------------------------------------------------------- Layout

export function cssGrid(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const cols = n(f, "columns", "Columns", 1, 12);
        const rows = n(f, "rows", "Rows", 1, 12);
        const gap = n(f, "gap", "Gap", 0, 64);
        const min = (f.minWidth ?? "").trim();
        const template = f.responsive === "true" ? `repeat(auto-fill, minmax(${Number(min) > 0 ? Number(min) : 120}px, 1fr))` : `repeat(${cols}, 1fr)`;
        const decl = `display: grid; grid-template-columns: ${template}; grid-template-rows: repeat(${rows}, minmax(48px, auto)); gap: ${gap}px`;
        const children = Array.from({ length: cols * rows }, (_, i) => `background: hsl(${(i * 37) % 360} 70% 70%); border-radius: 6px; min-height: 48px`);
        return { css: block(".grid", decl), preview: `width: 100%; min-width: 280px; ${decl}`, children };
    });
}

export function flexbox(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const items = n(f, "items", "Items", 1, 12);
        const decl = `display: flex; flex-direction: ${f.direction || "row"}; flex-wrap: ${f.wrap || "nowrap"}; justify-content: ${f.justify || "flex-start"}; align-items: ${f.align || "stretch"}; gap: ${n(f, "gap", "Gap", 0, 64)}px`;
        for (const [k, allowed] of [["direction", ["row", "row-reverse", "column", "column-reverse"]], ["wrap", ["nowrap", "wrap", "wrap-reverse"]], ["justify", ["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"]], ["align", ["stretch", "flex-start", "center", "flex-end", "baseline"]]] as const)
            if (f[k] && !(allowed as readonly string[]).includes(f[k])) throw new Error(`Invalid ${k}.`);
        const children = Array.from({ length: items }, (_, i) => `background: hsl(${(i * 47) % 360} 70% 68%); border-radius: 6px; min-width: 44px; min-height: ${30 + (i % 3) * 14}px; padding: 8px`);
        return { css: block(".container", decl), preview: `width: 100%; min-width: 280px; min-height: 200px; border: 1px dashed #8886; border-radius: 8px; padding: 8px; ${decl}`, children };
    });
}

// ---------------------------------------------------------------- SVG shapes

function seeded(seed: number) {
    let s = seed >>> 0 || 1;
    return () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 2 ** 32;
    };
}

export function blobPath(seed: number, points: number, randomness: number, size = 200): string {
    const rnd = seeded(seed);
    const c = size / 2;
    const pts = Array.from({ length: points }, (_, i) => {
        const angle = (i / points) * Math.PI * 2;
        const r = c * (0.65 + (rnd() - 0.5) * randomness * 0.6);
        return [c + Math.cos(angle) * r, c + Math.sin(angle) * r];
    });
    const mid = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let d = `M${mid(pts[points - 1], pts[0]).map((v) => v.toFixed(1)).join(",")}`;
    for (let i = 0; i < points; i++) {
        const next = pts[(i + 1) % points];
        d += ` Q${pts[i].map((v) => v.toFixed(1)).join(",")} ${mid(pts[i], next).map((v) => v.toFixed(1)).join(",")}`;
    }
    return `${d} Z`;
}

export function svgBlob(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const d = blobPath(n(f, "seed", "Seed", 1, 99999), n(f, "points", "Points", 3, 20), n(f, "randomness", "Randomness", 0, 100) / 100);
        const fill = f.gradient === "true" ? "url(#g)" : color(f, "c1", "Colour 1");
        const defs = f.gradient === "true" ? `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${color(f, "c1", "Colour 1")}"/><stop offset="100%" stop-color="${color(f, "c2", "Colour 2")}"/></linearGradient></defs>` : "";
        return { css: "", svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="400" height="400">${defs}<path d="${d}" fill="${fill}"/></svg>`, note: "Change the seed for a new shape." };
    });
}

export function cssBlob(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const rnd = seeded(n(f, "seed", "Seed", 1, 99999));
        const v = () => Math.round(30 + rnd() * 40);
        const r = `${v()}% ${100 - v()}% ${v()}% ${100 - v()}% / ${v()}% ${v()}% ${100 - v()}% ${100 - v()}%`;
        const decl = `width: 240px; height: 240px; border-radius: ${r}; background: linear-gradient(135deg, ${color(f, "c1", "Colour 1")}, ${color(f, "c2", "Colour 2")})`;
        const css = f.animate === "true" ? `${block(".blob", `${decl}; animation: blob-morph 8s ease-in-out infinite`)}\n\n@keyframes blob-morph {\n    0%, 100% { border-radius: ${r}; }\n    50% { border-radius: ${100 - v()}% ${v()}% ${100 - v()}% ${v()}% / ${100 - v()}% ${100 - v()}% ${v()}% ${v()}%; }\n}` : block(".blob", decl);
        return { css, preview: decl, note: "Uses the eight-value border-radius syntax, so no SVG is needed." };
    });
}

export function svgWave(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const w = 1440;
        const h = n(f, "height", "Height", 40, 600);
        const waves = n(f, "waves", "Waves", 1, 20);
        const amp = (n(f, "amplitude", "Amplitude", 0, 100) / 100) * (h / 2);
        const layers = n(f, "layers", "Layers", 1, 4);
        const c = color(f, "color", "Colour");
        const flip = f.position === "top";
        const rnd = seeded(n(f, "seed", "Seed", 1, 9999));
        const paths: string[] = [];
        for (let l = 0; l < layers; l++) {
            const base = h * (0.35 + (l / Math.max(1, layers)) * 0.4);
            const step = w / (waves * 2);
            let d = `M0,${base.toFixed(1)}`;
            for (let i = 0; i < waves * 2; i++) {
                const y = base + (i % 2 ? amp : -amp) * (0.6 + rnd() * 0.4);
                d += ` Q${(step * i + step / 2).toFixed(1)},${y.toFixed(1)} ${(step * (i + 1)).toFixed(1)},${base.toFixed(1)}`;
            }
            d += ` L${w},${h} L0,${h} Z`;
            paths.push(`<path d="${d}" fill="${c}" fill-opacity="${((l + 1) / layers).toFixed(2)}"/>`);
        }
        return { css: "", svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"${flip ? ' transform="scale(1,-1)"' : ""}>${paths.join("")}</svg>`, note: "Place the SVG at the top or bottom of a section with width: 100% and display: block." };
    });
}

export function svgPattern(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const s = n(f, "size", "Tile size", 8, 200);
        const fg = color(f, "color", "Shape colour");
        const bg = color(f, "background", "Background");
        const sw = n(f, "stroke", "Line width", 1, 20);
        const shapes: Record<string, string> = {
            circles: `<circle cx="${s / 2}" cy="${s / 2}" r="${s / 4}" fill="${fg}"/>`,
            squares: `<rect x="${s / 4}" y="${s / 4}" width="${s / 2}" height="${s / 2}" fill="${fg}"/>`,
            plus: `<path d="M${s / 2} ${s / 4}V${(s * 3) / 4}M${s / 4} ${s / 2}H${(s * 3) / 4}" stroke="${fg}" stroke-width="${sw}"/>`,
            lines: `<path d="M0 ${s}L${s} 0" stroke="${fg}" stroke-width="${sw}"/>`,
            waves: `<path d="M0 ${s / 2}Q${s / 4} 0 ${s / 2} ${s / 2}T${s} ${s / 2}" fill="none" stroke="${fg}" stroke-width="${sw}"/>`,
            triangles: `<path d="M${s / 2} ${s / 5}L${(s * 4) / 5} ${(s * 4) / 5}H${s / 5}Z" fill="${fg}"/>`,
        };
        const tile = shapes[f.shape || "circles"] ?? shapes.circles;
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><defs><pattern id="p" width="${s}" height="${s}" patternUnits="userSpaceOnUse"><rect width="${s}" height="${s}" fill="${bg}"/>${tile}</pattern></defs><rect width="100%" height="100%" fill="url(#p)"/></svg>`;
        return { css: "", svg, note: "Use the SVG as a background-image with background-repeat: repeat." };
    });
}

// ---------------------------------------------------------------- Colour helpers

/** Solves CSS filters that recolour a black icon to the target colour (hill-climbing search). */
export function filterForColor(target: [number, number, number], seed = 1): { filter: string; loss: number } {
    const rnd = seeded(seed);
    const apply = (p: number[]): [number, number, number] => {
        let [r, g, b] = [0, 0, 0];
        const clamp = (v: number) => Math.max(0, Math.min(255, v));
        const invert = p[0] / 100;
        [r, g, b] = [r, g, b].map((v) => clamp((invert + (v / 255) * (1 - 2 * invert)) * 255));
        const sep = p[1] / 100;
        [r, g, b] = [
            clamp(r * (0.393 + 0.607 * (1 - sep)) + g * (0.769 - 0.769 * (1 - sep)) + b * (0.189 - 0.189 * (1 - sep))),
            clamp(r * (0.349 - 0.349 * (1 - sep)) + g * (0.686 + 0.314 * (1 - sep)) + b * (0.168 - 0.168 * (1 - sep))),
            clamp(r * (0.272 - 0.272 * (1 - sep)) + g * (0.534 - 0.534 * (1 - sep)) + b * (0.131 + 0.869 * (1 - sep))),
        ];
        const sat = p[2] / 100;
        [r, g, b] = [
            clamp(r * (0.213 + 0.787 * sat) + g * (0.715 - 0.715 * sat) + b * (0.072 - 0.072 * sat)),
            clamp(r * (0.213 - 0.213 * sat) + g * (0.715 + 0.285 * sat) + b * (0.072 - 0.072 * sat)),
            clamp(r * (0.213 - 0.213 * sat) + g * (0.715 - 0.715 * sat) + b * (0.072 + 0.928 * sat)),
        ];
        const a = (p[3] / 180) * Math.PI;
        const [cos, sin] = [Math.cos(a), Math.sin(a)];
        [r, g, b] = [
            clamp(r * (0.213 + cos * 0.787 - sin * 0.213) + g * (0.715 - cos * 0.715 - sin * 0.715) + b * (0.072 - cos * 0.072 + sin * 0.928)),
            clamp(r * (0.213 - cos * 0.213 + sin * 0.143) + g * (0.715 + cos * 0.285 + sin * 0.14) + b * (0.072 - cos * 0.072 - sin * 0.283)),
            clamp(r * (0.213 - cos * 0.213 - sin * 0.787) + g * (0.715 - cos * 0.715 + sin * 0.715) + b * (0.072 + cos * 0.928 + sin * 0.072)),
        ];
        const br = p[4] / 100;
        [r, g, b] = [r, g, b].map((v) => clamp(v * br));
        const ct = p[5] / 100;
        [r, g, b] = [r, g, b].map((v) => clamp(v * ct + 255 * (0.5 - 0.5 * ct)));
        return [r, g, b];
    };
    const loss = (p: number[]) => {
        const c = apply(p);
        return Math.abs(c[0] - target[0]) + Math.abs(c[1] - target[1]) + Math.abs(c[2] - target[2]);
    };
    const bounds = [[0, 100], [0, 100], [0, 7500], [0, 360], [0, 200], [0, 200]];
    let best = { p: [50, 20, 3750, 50, 100, 100], l: Infinity };
    for (let attempt = 0; attempt < 12; attempt++) {
        let p = bounds.map(([lo, hi]) => lo + rnd() * (hi - lo));
        let l = loss(p);
        let step = 30;
        for (let i = 0; i < 1500; i++) {
            const q = p.map((v, k) => Math.max(bounds[k][0], Math.min(bounds[k][1], v + (rnd() - 0.5) * step * (k === 2 ? 40 : 1))));
            const lq = loss(q);
            if (lq < l) [p, l] = [q, lq];
            else step = Math.max(0.5, step * 0.995);
        }
        if (l < best.l) best = { p, l };
        if (best.l < 2) break;
    }
    const [inv, sep, sat, hue, bri, con] = best.p.map((v) => Math.round(v));
    return { filter: `invert(${inv}%) sepia(${sep}%) saturate(${sat}%) hue-rotate(${hue}deg) brightness(${bri}%) contrast(${con}%)`, loss: best.l };
}

export function cssFilterFromColor(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const c = color(f, "color", "Target colour");
        const rgb = hexToRgb(c);
        if (!rgb) throw new Error("Target colour must be a 3- or 6-digit hex colour.");
        const { filter, loss } = filterForColor(rgb, n(f, "seed", "Attempt", 1, 999));
        const decl = `filter: ${filter}`;
        return {
            css: block(".icon", decl),
            preview: "display: flex; gap: 24px; align-items: center",
            children: [`width: 80px; height: 80px; border-radius: 12px; background: #000; ${decl}`, `width: 80px; height: 80px; border-radius: 12px; background: ${c}`],
            note: `Left: black recoloured with the filter. Right: the target. Accuracy: ${loss < 5 ? "excellent" : loss < 15 ? "good" : "approximate; try another attempt number"}. Works on black icons and SVGs.`,
        };
    });
}

export function darkModePalette(f: Fields): CssGeneratorResult {
    return wrap(() => {
        const brand = color(f, "brand", "Brand colour");
        const rgb = hexToRgb(brand);
        if (!rgb) throw new Error("Brand colour must be a 3- or 6-digit hex colour.");
        const tint = (amount: number, base: string) => shade(base, amount);
        const neutral = f.tone === "warm" ? "#1c1917" : f.tone === "cool" ? "#0f172a" : "#18181b";
        const light = { bg: "#ffffff", surface: tint(0.92, neutral), text: neutral, muted: tint(0.45, neutral), border: tint(0.85, neutral), primary: brand, "primary-text": "#ffffff" };
        const dark = { bg: tint(-0.1, neutral), surface: tint(0.06, neutral), text: tint(0.92, neutral), muted: tint(0.6, neutral), border: tint(0.18, neutral), primary: tint(0.25, brand), "primary-text": neutral };
        const vars = (o: Record<string, string>) => Object.entries(o).map(([k, v]) => `    --${k}: ${v};`).join("\n");
        const css = `:root {\n${vars(light)}\n}\n\n@media (prefers-color-scheme: dark) {\n    :root {\n${vars(dark).replace(/^/gm, "    ")}\n    }\n}\n\n:root[data-theme="dark"] {\n${vars(dark)}\n}`;
        const swatch = (bg: string, fg: string) => `display: flex; align-items: center; justify-content: center; width: 120px; height: 90px; border-radius: 10px; background: ${bg}; border: 2px solid ${fg}`;
        return { css, preview: "display: grid; grid-template-columns: repeat(4, 120px); gap: 10px", children: [swatch(light.bg, light.primary), swatch(light.surface, light.text), swatch(dark.bg, dark.primary), swatch(dark.surface, dark.text)], note: "Top row: light theme (background, surface). Right two: dark theme. Check text contrast with the Contrast Checker." };
    });
}
