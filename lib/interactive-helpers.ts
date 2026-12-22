/** Pure helpers behind the interactive tools: pitch, typing scores, word frequencies, Gantt SVG, link-in-bio pages and fingerprint entropy. */

/* ---------- pitch ---------- */

const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

/** Autocorrelation pitch estimate with parabolic interpolation; null when the signal is too quiet or unpitched. */
export function detectPitch(buf: Float32Array, sampleRate: number, minHz = 50, maxHz = 1500): number | null {
    let rms = 0;
    for (const v of buf) rms += v * v;
    rms = Math.sqrt(rms / buf.length);
    if (rms < 0.01) return null;
    const minLag = Math.floor(sampleRate / maxHz), maxLag = Math.min(buf.length - 1, Math.ceil(sampleRate / minHz));
    const corr = new Float32Array(maxLag + 2);
    for (let lag = minLag; lag <= maxLag + 1; lag++) {
        let s = 0;
        for (let i = 0; i + lag < buf.length; i++) s += buf[i] * buf[i + lag];
        corr[lag] = s;
    }
    let best = -1, bestVal = 0;
    // First peak that reaches 90% of the global maximum avoids octave errors.
    let max = 0;
    for (let lag = minLag; lag <= maxLag; lag++) max = Math.max(max, corr[lag]);
    for (let lag = minLag + 1; lag < maxLag; lag++) {
        if (corr[lag] > corr[lag - 1] && corr[lag] >= corr[lag + 1] && corr[lag] >= 0.9 * max) {
            best = lag;
            bestVal = corr[lag];
            break;
        }
    }
    if (best < 0 || bestVal <= 0) return null;
    const a = corr[best - 1], b = corr[best], c = corr[best + 1];
    const shift = (a - c) / (2 * (a - 2 * b + c) || 1);
    return sampleRate / (best + (Number.isFinite(shift) ? shift : 0));
}

export function noteFor(hz: number, a4 = 440): { name: string; octave: number; cents: number; target: number } {
    const midi = 69 + 12 * Math.log2(hz / a4);
    const n = Math.round(midi);
    const target = a4 * 2 ** ((n - 69) / 12);
    return { name: NOTES[((n % 12) + 12) % 12], octave: Math.floor(n / 12) - 1, cents: Math.round((midi - n) * 100), target };
}

export const TUNINGS: Record<string, { label: string; notes: [string, number][] }> = {
    standard: { label: "Standard E A D G B E", notes: [["E2", 82.41], ["A2", 110], ["D3", 146.83], ["G3", 196], ["B3", 246.94], ["E4", 329.63]] },
    dropd: { label: "Drop D", notes: [["D2", 73.42], ["A2", 110], ["D3", 146.83], ["G3", 196], ["B3", 246.94], ["E4", 329.63]] },
    halfdown: { label: "Half step down", notes: [["D#2", 77.78], ["G#2", 103.83], ["C#3", 138.59], ["F#3", 185], ["A#3", 233.08], ["D#4", 311.13]] },
    ukulele: { label: "Ukulele G C E A", notes: [["G4", 392], ["C4", 261.63], ["E4", 329.63], ["A4", 440]] },
    bass: { label: "Bass E A D G", notes: [["E1", 41.2], ["A1", 55], ["D2", 73.42], ["G2", 98]] },
};

/** Closest string of a tuning to a detected frequency. */
export function nearestString(hz: number, tuning: string): { note: string; target: number; cents: number } {
    const list = (TUNINGS[tuning] ?? TUNINGS.standard).notes;
    let best = list[0];
    for (const s of list) if (Math.abs(Math.log2(hz / s[1])) < Math.abs(Math.log2(hz / best[1]))) best = s;
    return { note: best[0], target: best[1], cents: Math.round(1200 * Math.log2(hz / best[1])) };
}

/* ---------- typing ---------- */

export function typingScore(target: string, typed: string, seconds: number): { wpm: number; rawWpm: number; accuracy: number; errors: number } {
    let correct = 0, errors = 0;
    for (let i = 0; i < typed.length; i++) {
        if (typed[i] === target[i]) correct++;
        else errors++;
    }
    const minutes = Math.max(seconds, 1) / 60;
    return { wpm: Math.round(correct / 5 / minutes), rawWpm: Math.round(typed.length / 5 / minutes), accuracy: typed.length ? Math.round((correct / typed.length) * 1000) / 10 : 100, errors };
}

/* ---------- word cloud ---------- */

const STOP = new Set("a an and are as at be been but by for from had has have he her his i if in into is it its me my not of on or our she so that the their them then there these they this to was we were what when which who will with you your".split(" "));

export function wordFrequencies(text: string, opts: { min?: number; limit?: number; stopwords?: boolean; extraStop?: string[] } = {}): [string, number][] {
    const extra = new Set((opts.extraStop ?? []).map((w) => w.toLowerCase()));
    const counts = new Map<string, number>();
    for (const raw of text.toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? []) {
        const w = raw.replace(/['’]s$/, "").replace(/['’-]+$/, "");
        if (w.length < (opts.min ?? 3) || /^\d+$/.test(w) || extra.has(w) || (opts.stopwords !== false && STOP.has(w))) continue;
        counts.set(w, (counts.get(w) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, opts.limit ?? 100);
}

/* ---------- Gantt ---------- */

export interface GanttTask {
    name: string;
    start: Date;
    end: Date;
    group?: string;
}

export function parseGantt(text: string): GanttTask[] {
    const tasks: GanttTask[] = [];
    for (const [i, raw] of text.split(/\r?\n/).entries()) {
        const line = raw.trim();
        if (!line || line.startsWith("#")) continue;
        const parts = line.split(/\s*[,|;\t]\s*/);
        if (parts.length < 3) throw new Error(`Line ${i + 1}: use Task, start date, end date or days (for example: Design, 2025-01-06, 5).`);
        const [name, s, e, group] = parts;
        const start = new Date(`${s}T00:00:00Z`);
        if (Number.isNaN(start.getTime())) throw new Error(`Line ${i + 1}: "${s}" is not a date (use YYYY-MM-DD).`);
        const end = /^\d+$/.test(e) ? new Date(start.getTime() + Number(e) * 86400000) : new Date(`${e}T00:00:00Z`);
        if (Number.isNaN(end.getTime()) || end <= start) throw new Error(`Line ${i + 1}: the end must be a later date or a number of days.`);
        tasks.push({ name, start, end, group });
    }
    if (!tasks.length) throw new Error("Add at least one task.");
    return tasks;
}

const PALETTE = ["#2563eb", "#16a34a", "#db2777", "#d97706", "#7c3aed", "#0891b2", "#dc2626", "#4d7c0f"];
const escXml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function ganttSvg(tasks: GanttTask[], title = ""): string {
    const day = 86400000;
    const min = Math.min(...tasks.map((t) => t.start.getTime())), max = Math.max(...tasks.map((t) => t.end.getTime()));
    const days = Math.max(1, Math.round((max - min) / day));
    const label = Math.min(260, 40 + Math.max(...tasks.map((t) => t.name.length)) * 7.2);
    const dayW = Math.max(6, Math.min(40, 900 / days));
    const top = title ? 70 : 44, rowH = 30;
    const W = Math.ceil(label + days * dayW + 20), H = top + tasks.length * rowH + 20;
    const groups = [...new Set(tasks.map((t) => t.group ?? ""))];
    const out: string[] = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="system-ui, sans-serif" font-size="12">`, `<rect width="100%" height="100%" fill="#ffffff"/>`];
    if (title) out.push(`<text x="12" y="26" font-size="18" font-weight="700" fill="#111827">${escXml(title)}</text>`);
    const step = days > 120 ? 30 : days > 40 ? 7 : 1;
    for (let d = 0; d <= days; d += step) {
        const x = label + d * dayW;
        const date = new Date(min + d * day);
        out.push(`<line x1="${x}" y1="${top - 8}" x2="${x}" y2="${H - 16}" stroke="#e5e7eb"/>`);
        if (d < days) out.push(`<text x="${x + 2}" y="${top - 12}" fill="#6b7280" font-size="10">${step === 30 ? date.toISOString().slice(0, 7) : date.toISOString().slice(5, 10)}</text>`);
    }
    tasks.forEach((t, i) => {
        const y = top + i * rowH;
        const x = label + ((t.start.getTime() - min) / day) * dayW;
        const w = Math.max(3, ((t.end.getTime() - t.start.getTime()) / day) * dayW);
        const color = PALETTE[groups.indexOf(t.group ?? "") % PALETTE.length];
        out.push(`<text x="12" y="${y + 19}" fill="#111827">${escXml(t.name)}</text>`, `<rect x="${x.toFixed(1)}" y="${y + 6}" width="${w.toFixed(1)}" height="${rowH - 12}" rx="4" fill="${color}"><title>${escXml(t.name)}: ${t.start.toISOString().slice(0, 10)} → ${t.end.toISOString().slice(0, 10)}</title></rect>`);
    });
    out.push("</svg>");
    return out.join("");
}

/* ---------- link in bio ---------- */

export function linkInBio(fields: Record<string, string>): string {
    const name = (fields.name ?? "").trim() || "Your Name";
    const links = (fields.links ?? "")
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean)
        .map((l) => {
            const m = /^(.*?)\s*[|,]\s*(\S+)$/.exec(l) ?? /^(\S+)$/.exec(l);
            if (!m) throw new Error(`"${l}" needs a label and URL, like: My shop | https://example.com`);
            const url = m[2] ?? m[1];
            if (!/^(https?:|mailto:|tel:)/i.test(url)) throw new Error(`"${url}" must start with https://, mailto: or tel:`);
            return { label: m[2] ? m[1] : url.replace(/^https?:\/\//, ""), url };
        });
    if (!links.length) throw new Error("Add at least one link, one per line: Label | https://…");
    const accent = /^#[0-9a-f]{6}$/i.test(fields.accent ?? "") ? fields.accent : "#7c3aed";
    const dark = fields.theme === "dark";
    const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    const initials = name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(name)}</title>
<meta name="description" content="${esc(fields.bio ?? "")}">
<style>
:root{--bg:${dark ? "#0b0b10" : "#f7f7fb"};--fg:${dark ? "#f4f4f5" : "#111827"};--card:${dark ? "#18181f" : "#ffffff"};--accent:${accent}}
*{box-sizing:border-box}body{margin:0;min-height:100vh;background:var(--bg);color:var(--fg);font:16px/1.5 system-ui,sans-serif;display:flex;justify-content:center;padding:48px 16px}
main{width:100%;max-width:28rem;text-align:center}.avatar{width:96px;height:96px;border-radius:50%;margin:0 auto 16px;display:grid;place-items:center;background:var(--accent);color:#fff;font-size:34px;font-weight:700}
h1{font-size:1.4rem;margin:0}p{opacity:.75;margin:.4rem 0 1.6rem}a{display:block;margin:0 0 12px;padding:14px 18px;border-radius:14px;background:var(--card);color:var(--fg);text-decoration:none;font-weight:600;border:2px solid transparent;box-shadow:0 1px 3px #0001}
a:hover,a:focus-visible{border-color:var(--accent);outline:none}
</style>
</head>
<body>
<main>
<div class="avatar" aria-hidden="true">${esc(initials)}</div>
<h1>${esc(name)}</h1>
${fields.bio?.trim() ? `<p>${esc(fields.bio.trim())}</p>` : ""}
${links.map((l) => `<a href="${esc(l.url)}" rel="noopener">${esc(l.label)}</a>`).join("\n")}
</main>
</body>
</html>
`;
}

/* ---------- fingerprint ---------- */

/** Rough entropy (bits) of a list of signals, from how many values each can typically take. */
export function fingerprintBits(signals: { values: number }[]): number {
    return Math.round(signals.reduce((s, x) => s + Math.log2(Math.max(1, x.values)), 0) * 10) / 10;
}

export async function sha256Hex(text: string): Promise<string> {
    const b = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
    return Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
}
