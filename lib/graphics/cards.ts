/**
 * Drawing routines for the image generator tools. Each takes a 2D context and the
 * form values and draws at the size returned by its `size` function, so the same
 * code renders the live preview and the download.
 */

export type Values = Record<string, string>;

export interface CardDesign {
    size: (v: Values) => [number, number];
    draw: (ctx: CanvasRenderingContext2D, v: Values, w: number, h: number) => void;
}

const num = (v: Values, k: string, d: number) => {
    const n = Number(v[k]);
    return v[k] !== undefined && v[k] !== "" && Number.isFinite(n) ? n : d;
};
const col = (v: string | undefined, d: string) => (/^#[0-9a-f]{6}$/i.test(v ?? "") ? (v as string) : d);

/** Greedy word wrap; returns the lines and the font size that fits maxLines inside maxW. */
export function fitText(ctx: CanvasRenderingContext2D, text: string, maxW: number, maxH: number, start: number, font: (px: number) => string, lineHeight = 1.25): { lines: string[]; size: number } {
    for (let size = start; size >= 8; size = Math.floor(size * 0.92)) {
        ctx.font = font(size);
        const lines: string[] = [];
        for (const para of text.split(/\r?\n/)) {
            let line = "";
            for (const word of para.split(/\s+/).filter(Boolean)) {
                const next = line ? `${line} ${word}` : word;
                if (ctx.measureText(next).width > maxW && line) {
                    lines.push(line);
                    line = word;
                } else line = next;
            }
            lines.push(line);
        }
        const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
        if (lines.length * size * lineHeight <= maxH && widest <= maxW) return { lines, size };
    }
    ctx.font = font(8);
    return { lines: [text], size: 8 };
}

function background(ctx: CanvasRenderingContext2D, v: Values, w: number, h: number) {
    const style = v.background || "gradient";
    if (style === "gradient") {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, col(v.color1, "#4f46e5"));
        g.addColorStop(1, col(v.color2, "#db2777"));
        ctx.fillStyle = g;
    } else ctx.fillStyle = col(v.color1, "#111827");
    ctx.fillRect(0, 0, w, h);
    if (style === "dots") {
        ctx.fillStyle = "rgba(255,255,255,0.08)";
        const step = Math.max(16, Math.round(w / 40));
        for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) {
            ctx.beginPath();
            ctx.arc(x, y, step / 10, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}

const SOCIAL: Record<string, [number, number]> = { "og": [1200, 630], "instagram": [1080, 1080], "story": [1080, 1920], "x": [1600, 900], "linkedin": [1200, 627], "youtube": [1280, 720], "pinterest": [1000, 1500] };

export const socialImage: CardDesign = {
    size: (v) => SOCIAL[v.preset] ?? SOCIAL.og,
    draw(ctx, v, w, h) {
        background(ctx, v, w, h);
        const pad = Math.round(Math.min(w, h) * 0.08);
        const fg = col(v.text, "#ffffff");
        const font = (px: number) => `800 ${px}px ${v.font || "system-ui, sans-serif"}`;
        ctx.textBaseline = "top";
        ctx.textAlign = v.align === "center" ? "center" : "left";
        const x = v.align === "center" ? w / 2 : pad;
        const title = fitText(ctx, v.title || "Your headline here", w - pad * 2, h * 0.5, Math.round(h * 0.13), font, 1.15);
        const subSize = Math.round(title.size * 0.42);
        const blockH = title.lines.length * title.size * 1.15 + (v.subtitle ? subSize * 1.9 : 0);
        let y = v.align === "center" ? (h - blockH) / 2 : h - pad - blockH - (v.brand ? subSize * 1.6 : 0);
        ctx.fillStyle = fg;
        ctx.font = font(title.size);
        for (const line of title.lines) {
            ctx.fillText(line, x, y);
            y += title.size * 1.15;
        }
        if (v.subtitle) {
            ctx.globalAlpha = 0.85;
            ctx.font = `500 ${subSize}px ${v.font || "system-ui, sans-serif"}`;
            ctx.fillText(v.subtitle, x, y + subSize * 0.6, w - pad * 2);
            ctx.globalAlpha = 1;
        }
        if (v.brand) {
            ctx.font = `700 ${subSize}px ${v.font || "system-ui, sans-serif"}`;
            ctx.textAlign = "left";
            ctx.globalAlpha = 0.9;
            ctx.fillText(v.brand, pad, pad);
            ctx.globalAlpha = 1;
        }
    },
};

export const quoteCard: CardDesign = {
    size: (v) => SOCIAL[v.preset] ?? SOCIAL.instagram,
    draw(ctx, v, w, h) {
        background(ctx, { ...v, background: v.background || "solid", color1: v.color1 || "#0f172a" }, w, h);
        const pad = Math.round(Math.min(w, h) * 0.1);
        const fg = col(v.text, "#f8fafc");
        const serif = v.font || 'Georgia, "Times New Roman", serif';
        ctx.fillStyle = col(v.accent, "#f59e0b");
        ctx.font = `700 ${Math.round(h * 0.22)}px ${serif}`;
        ctx.textBaseline = "top";
        ctx.textAlign = "left";
        ctx.fillText("\u201C", pad * 0.8, pad * 0.3);
        const q = fitText(ctx, v.quote || "The best way to predict the future is to invent it.", w - pad * 2, h * 0.55, Math.round(h * 0.075), (px) => `italic 500 ${px}px ${serif}`, 1.35);
        let y = (h - q.lines.length * q.size * 1.35) / 2 - q.size * 0.4;
        ctx.fillStyle = fg;
        ctx.font = `italic 500 ${q.size}px ${serif}`;
        ctx.textAlign = "center";
        for (const line of q.lines) {
            ctx.fillText(line, w / 2, y);
            y += q.size * 1.35;
        }
        if (v.author) {
            ctx.fillStyle = col(v.accent, "#f59e0b");
            ctx.fillRect(w / 2 - q.size, y + q.size * 0.6, q.size * 2, Math.max(2, q.size * 0.08));
            ctx.fillStyle = fg;
            ctx.font = `600 ${Math.round(q.size * 0.6)}px system-ui, sans-serif`;
            ctx.fillText(`— ${v.author}`, w / 2, y + q.size * 1.1, w - pad * 2);
        }
    },
};

export const businessCard: CardDesign = {
    // 3.5 × 2 in at 300 DPI, or 85 × 55 mm.
    size: (v) => (v.format === "eu" ? [1004, 650] : [1050, 600]),
    draw(ctx, v, w, h) {
        const dark = v.theme === "dark";
        ctx.fillStyle = dark ? col(v.color1, "#111827") : "#ffffff";
        ctx.fillRect(0, 0, w, h);
        const accent = col(v.accent, "#2563eb");
        ctx.fillStyle = accent;
        if (v.layout === "band") ctx.fillRect(0, 0, w * 0.06, h);
        else ctx.fillRect(0, h - h * 0.05, w, h * 0.05);
        const fg = dark ? "#f9fafb" : "#111827", muted = dark ? "#9ca3af" : "#4b5563";
        const left = v.layout === "band" ? w * 0.12 : w * 0.08;
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillStyle = fg;
        ctx.font = `700 ${Math.round(h * 0.11)}px ${v.font || "system-ui, sans-serif"}`;
        ctx.fillText(v.name || "Alex Morgan", left, h * 0.3, w - left * 2);
        ctx.fillStyle = accent;
        ctx.font = `600 ${Math.round(h * 0.055)}px system-ui, sans-serif`;
        ctx.fillText(v.role || "Product Designer", left, h * 0.4, w - left * 2);
        ctx.fillStyle = muted;
        ctx.font = `${Math.round(h * 0.05)}px system-ui, sans-serif`;
        const lines = [v.company, v.phone, v.email, v.website, v.address].filter((x) => x?.trim());
        lines.forEach((line, i) => ctx.fillText(line!, left, h * 0.58 + i * h * 0.075, w - left * 2));
    },
};

export const textFavicon: CardDesign = {
    size: (v) => [num(v, "size", 512), num(v, "size", 512)],
    draw(ctx, v, w, h) {
        ctx.clearRect(0, 0, w, h);
        const shape = v.shape || "rounded";
        ctx.fillStyle = col(v.color1, "#2563eb");
        ctx.beginPath();
        if (shape === "circle") ctx.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2);
        else ctx.roundRect(0, 0, w, h, shape === "square" ? 0 : w * 0.22);
        ctx.fill();
        const text = (v.text || "W").slice(0, 3);
        const size = w * (text.length === 1 ? 0.62 : text.length === 2 ? 0.48 : 0.36);
        ctx.fillStyle = col(v.textColor, "#ffffff");
        ctx.font = `${v.weight || "800"} ${size}px ${v.font || "system-ui, sans-serif"}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "alphabetic";
        const m = ctx.measureText(text);
        // Centre the glyphs optically using their measured ink box.
        ctx.fillText(text, w / 2, h / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2, w * 0.86);
    },
};

export const placeholderImage: CardDesign = {
    size: (v) => [Math.max(1, Math.min(8000, num(v, "width", 1200))), Math.max(1, Math.min(8000, num(v, "height", 630)))],
    draw(ctx, v, w, h) {
        ctx.fillStyle = col(v.color1, "#cbd5e1");
        ctx.fillRect(0, 0, w, h);
        if (v.cross === "yes") {
            ctx.strokeStyle = "rgba(0,0,0,0.12)";
            ctx.lineWidth = Math.max(1, Math.min(w, h) / 200);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(w, h);
            ctx.moveTo(w, 0);
            ctx.lineTo(0, h);
            ctx.stroke();
        }
        const label = v.label?.trim() || `${w} × ${h}`;
        ctx.fillStyle = col(v.textColor, "#475569");
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const t = fitText(ctx, label, w * 0.8, h * 0.6, Math.max(10, Math.round(Math.min(w, h) * 0.12)), (px) => `600 ${px}px system-ui, sans-serif`);
        ctx.font = `600 ${t.size}px system-ui, sans-serif`;
        t.lines.forEach((line, i) => ctx.fillText(line, w / 2, h / 2 + (i - (t.lines.length - 1) / 2) * t.size * 1.25));
    },
};

export const DESIGNS = { socialImage, quoteCard, businessCard, textFavicon, placeholderImage };
export type DesignName = keyof typeof DESIGNS;

/** SVG version of a placeholder, handy for HTML mockups. */
export function placeholderSvg(v: Values): string {
    const [w, h] = placeholderImage.size(v);
    const label = (v.label?.trim() || `${w} × ${h}`).replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const size = Math.max(10, Math.round(Math.min(w, h) * 0.12));
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="${col(v.color1, "#cbd5e1")}"/>${v.cross === "yes" ? `<path d="M0 0L${w} ${h}M${w} 0L0 ${h}" stroke="#0000001f" stroke-width="${Math.max(1, Math.min(w, h) / 200)}"/>` : ""}<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="600" font-size="${size}" fill="${col(v.textColor, "#475569")}">${label}</text></svg>`;
}
