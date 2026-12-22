/** ASCII banners, crypto recipes, colour gamut checks and RSS parsing. */

type Fields = Record<string, string>;

/* ---------- ASCII art banner (5-row block font) ---------- */

const FONT: Record<string, string[]> = {
    A: [" ### ", "#   #", "#####", "#   #", "#   #"], B: ["#### ", "#   #", "#### ", "#   #", "#### "], C: [" ####", "#    ", "#    ", "#    ", " ####"],
    D: ["#### ", "#   #", "#   #", "#   #", "#### "], E: ["#####", "#    ", "#### ", "#    ", "#####"], F: ["#####", "#    ", "#### ", "#    ", "#    "],
    G: [" ####", "#    ", "#  ##", "#   #", " ####"], H: ["#   #", "#   #", "#####", "#   #", "#   #"], I: ["#####", "  #  ", "  #  ", "  #  ", "#####"],
    J: ["#####", "   # ", "   # ", "#  # ", " ##  "], K: ["#   #", "#  # ", "###  ", "#  # ", "#   #"], L: ["#    ", "#    ", "#    ", "#    ", "#####"],
    M: ["#   #", "## ##", "# # #", "#   #", "#   #"], N: ["#   #", "##  #", "# # #", "#  ##", "#   #"], O: [" ### ", "#   #", "#   #", "#   #", " ### "],
    P: ["#### ", "#   #", "#### ", "#    ", "#    "], Q: [" ### ", "#   #", "# # #", "#  # ", " ## #"], R: ["#### ", "#   #", "#### ", "#  # ", "#   #"],
    S: [" ####", "#    ", " ### ", "    #", "#### "], T: ["#####", "  #  ", "  #  ", "  #  ", "  #  "], U: ["#   #", "#   #", "#   #", "#   #", " ### "],
    V: ["#   #", "#   #", "#   #", " # # ", "  #  "], W: ["#   #", "#   #", "# # #", "## ##", "#   #"], X: ["#   #", " # # ", "  #  ", " # # ", "#   #"],
    Y: ["#   #", " # # ", "  #  ", "  #  ", "  #  "], Z: ["#####", "   # ", "  #  ", " #   ", "#####"],
    "0": [" ### ", "#  ##", "# # #", "##  #", " ### "], "1": ["  #  ", " ##  ", "  #  ", "  #  ", " ### "], "2": [" ### ", "#   #", "  ## ", " #   ", "#####"],
    "3": ["#### ", "    #", " ### ", "    #", "#### "], "4": ["#   #", "#   #", "#####", "    #", "    #"], "5": ["#####", "#    ", "#### ", "    #", "#### "],
    "6": [" ### ", "#    ", "#### ", "#   #", " ### "], "7": ["#####", "    #", "   # ", "  #  ", "  #  "], "8": [" ### ", "#   #", " ### ", "#   #", " ### "],
    "9": [" ### ", "#   #", " ####", "    #", " ### "], " ": ["   ", "   ", "   ", "   ", "   "], "!": ["#", "#", "#", " ", "#"], "?": [" ### ", "#   #", "  ## ", "     ", "  #  "],
    ".": [" ", " ", " ", " ", "#"], ",": ["  ", "  ", "  ", " #", "# "], "-": ["    ", "    ", "####", "    ", "    "], "+": ["     ", "  #  ", "#####", "  #  ", "     "],
    ":": [" ", "#", " ", "#", " "], "'": ["#", "#", " ", " ", " "], "/": ["    #", "   # ", "  #  ", " #   ", "#    "], "&": [" ##  ", "#  # ", " ## #", "#  # ", " ## #"],
    "@": [" ### ", "# ###", "# # #", "# ###", " ####"], "#": [" # # ", "#####", " # # ", "#####", " # # "], "=": ["    ", "####", "    ", "####", "    "], _: ["     ", "     ", "     ", "     ", "#####"],
};

const STYLES: Record<string, (row: string) => string> = {
    hash: (r) => r,
    block: (r) => r.replace(/#/g, "█"),
    shade: (r) => r.replace(/#/g, "▓").replace(/ /g, "░"),
    star: (r) => r.replace(/#/g, "*"),
    dots: (r) => r.replace(/#/g, "●"),
};

export function asciiBanner(fields: Fields): string {
    const text = (fields.text ?? "").toUpperCase();
    if (!text.trim()) throw new Error("Type some text.");
    const style = STYLES[fields.style || "hash"] ?? STYLES.hash;
    const gap = " ".repeat(Math.max(0, Math.min(4, Number(fields.spacing ?? 1))));
    const lines = text.split(/\r?\n/).slice(0, 10);
    const missing = new Set<string>();
    const out = lines.map((line) => {
        const glyphs = [...line].map((ch) => {
            if (!FONT[ch]) missing.add(ch);
            return FONT[ch] ?? FONT["?"];
        });
        return [0, 1, 2, 3, 4].map((row) => style(glyphs.map((g) => g[row]).join(gap)).replace(/\s+$/, "")).join("\n");
    });
    const banner = out.join("\n\n");
    const framed = fields.border === "yes" ? frame(banner) : banner;
    return missing.size ? `${framed}\n\n(Shown as ? : ${[...missing].join(" ")})` : framed;
}

function frame(s: string): string {
    const rows = s.split("\n");
    const w = Math.max(...rows.map((r) => [...r].length));
    return [`+${"-".repeat(w + 2)}+`, ...rows.map((r) => `| ${r}${" ".repeat(w - [...r].length)} |`), `+${"-".repeat(w + 2)}+`].join("\n");
}

/* ---------- Crypto recipe workbench ---------- */

const enc = new TextEncoder();
const dec = new TextDecoder("utf-8", { fatal: false });
const toHex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
const b64e = (b: Uint8Array) => {
    let s = "";
    for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
    return btoa(s);
};
const b64d = (s: string) => {
    const clean = s.replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
    try {
        return Uint8Array.from(atob(clean + "=".repeat((4 - (clean.length % 4)) % 4)), (c) => c.charCodeAt(0));
    } catch {
        throw new Error("Input is not valid Base64.");
    }
};

type Step = (data: Uint8Array, arg: string) => Uint8Array | Promise<Uint8Array>;

const text = (fn: (s: string, arg: string) => string): Step => (d, a) => enc.encode(fn(dec.decode(d), a));
const digest = (algo: string): Step => async (d) => enc.encode(toHex(new Uint8Array(await crypto.subtle.digest(algo, d as BufferSource))));
const rot = (s: string, n: number) => s.replace(/[a-z]/gi, (c) => {
    const base = c <= "Z" ? 65 : 97;
    return String.fromCharCode(((((c.charCodeAt(0) - base + n) % 26) + 26) % 26) + base);
});

export const RECIPE_STEPS: Record<string, Step> = {
    "to-base64": (d) => enc.encode(b64e(d)),
    "from-base64": (d) => b64d(dec.decode(d)),
    "to-base64url": (d) => enc.encode(b64e(d).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")),
    "to-hex": (d) => enc.encode(toHex(d)),
    "from-hex": (d) => {
        const s = dec.decode(d).replace(/[\s:]|0x/gi, "");
        if (!/^([0-9a-f]{2})*$/i.test(s)) throw new Error("Input is not valid hex.");
        return Uint8Array.from(s.match(/../g) ?? [], (h) => parseInt(h, 16));
    },
    "to-binary": (d) => enc.encode(Array.from(d, (x) => x.toString(2).padStart(8, "0")).join(" ")),
    "from-binary": (d) => Uint8Array.from(dec.decode(d).trim().split(/\s+/).filter(Boolean), (b) => parseInt(b, 2)),
    "url-encode": text((s) => encodeURIComponent(s)),
    "url-decode": text((s) => decodeURIComponent(s.replace(/\+/g, " "))),
    "html-escape": text((s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;")),
    "html-unescape": text((s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&")),
    rot13: text((s) => rot(s, 13)),
    caesar: text((s, a) => rot(s, Number(a) || 3)),
    reverse: text((s) => [...s].reverse().join("")),
    upper: text((s) => s.toUpperCase()),
    lower: text((s) => s.toLowerCase()),
    trim: text((s) => s.trim()),
    xor: (d, a) => {
        const key = a.startsWith("0x") ? Uint8Array.from(a.slice(2).match(/../g) ?? [], (h) => parseInt(h, 16)) : enc.encode(a);
        if (!key.length) throw new Error("xor needs a key, for example: xor secret or xor 0x2a.");
        return d.map((b, i) => b ^ key[i % key.length]);
    },
    sha1: digest("SHA-1"),
    sha256: digest("SHA-256"),
    sha384: digest("SHA-384"),
    sha512: digest("SHA-512"),
    "hmac-sha256": async (d, a) => {
        const key = await crypto.subtle.importKey("raw", enc.encode(a), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
        return enc.encode(toHex(new Uint8Array(await crypto.subtle.sign("HMAC", key, d as BufferSource))));
    },
    "jwt-decode": text((s) => {
        const parts = s.trim().split(".");
        if (parts.length < 2) throw new Error("Input is not a JWT.");
        return parts.slice(0, 2).map((p) => JSON.stringify(JSON.parse(dec.decode(b64d(p))), null, 2)).join("\n");
    }),
    "json-pretty": text((s) => JSON.stringify(JSON.parse(s), null, 2)),
    "json-minify": text((s) => JSON.stringify(JSON.parse(s))),
};

export async function runRecipe(fields: Fields): Promise<string> {
    const recipe = (fields.recipe ?? "").split(/\r?\n|\s*\|\s*/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
    if (!recipe.length) throw new Error(`Add at least one step. Steps: ${Object.keys(RECIPE_STEPS).join(", ")}.`);
    let data: Uint8Array = enc.encode(fields.input ?? "");
    const trace: string[] = [];
    for (const [i, line] of recipe.entries()) {
        const [name, ...rest] = line.split(/\s+/);
        const step = RECIPE_STEPS[name.toLowerCase()];
        if (!step) throw new Error(`Step ${i + 1}: unknown operation "${name}". Use one of: ${Object.keys(RECIPE_STEPS).join(", ")}.`);
        try {
            data = await step(data, rest.join(" "));
        } catch (e) {
            throw new Error(`Step ${i + 1} (${name}): ${(e as Error).message}`);
        }
        trace.push(`${i + 1}. ${line} → ${data.length} bytes`);
    }
    const asText = dec.decode(data);
    const printable = !/[\u0000-\u0008\u000e-\u001f\ufffd]/.test(asText);
    return `${printable ? asText : `(binary output, hex) ${toHex(data)}`}\n\n---\n${trace.join("\n")}`;
}

/* ---------- Colour gamut ---------- */

type Vec = [number, number, number];
const mul = (m: number[], v: Vec): Vec => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
const LMS_TO_XYZ_FROM_OKLAB = {
    lab2lms: [1, 0.3963377774, 0.2158037573, 1, -0.1055613458, -0.0638541728, 1, -0.0894841775, -1.291485548],
    lms2xyz: [1.2268798758459243, -0.5578149944602171, 0.2813910456659647, -0.0405757452148008, 1.112286803280317, -0.0717110580655164, -0.0763729366746601, -0.4214933324022432, 1.5869240198367816],
};
const XYZ_TO: Record<string, number[]> = {
    srgb: [3.2409699419045226, -1.537383177570094, -0.4986107602930034, -0.9692436362808796, 1.8759675015077202, 0.04155505740717559, 0.05563007969699366, -0.20397695888897652, 1.0569715142428786],
    p3: [2.493496911941425, -0.9313836179191239, -0.40271078445071684, -0.8294889695615747, 1.7626640603183463, 0.023624685841943577, 0.03584583024378447, -0.07617238926804182, 0.9568845240076872],
    rec2020: [1.7166511879712674, -0.35567078377639233, -0.25336628137365974, -0.6666843518324892, 1.6164812366349395, 0.01576854581391113, 0.017639857445310783, -0.042770613257808524, 0.9421031212354738],
};
const SRGB_TO_XYZ = [0.41239079926595934, 0.357584339383878, 0.1804807884018343, 0.21263900587151027, 0.715168678767756, 0.07219231536073371, 0.01933081871559182, 0.11919477979462598, 0.9505321522496607];
const P3_TO_XYZ = [0.4865709486482162, 0.26566769316909306, 0.1982172852343625, 0.2289745640697488, 0.6917385218365064, 0.079286914093745, 0, 0.04511338185890264, 1.043944368900976];

const srgbLin = (c: number) => (Math.abs(c) <= 0.04045 ? c / 12.92 : Math.sign(c) * ((Math.abs(c) + 0.055) / 1.055) ** 2.4);
const srgbGam = (c: number) => (Math.abs(c) <= 0.0031308 ? 12.92 * c : Math.sign(c) * (1.055 * Math.abs(c) ** (1 / 2.4) - 0.055));

/** Parse #hex, rgb(), color(display-p3 …), oklch() or oklab() into CIE XYZ (D65). */
export function parseColorToXyz(input: string): Vec {
    const s = input.trim().toLowerCase();
    let m: RegExpExecArray | null;
    if ((m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/.exec(s))) {
        const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
        return mul(SRGB_TO_XYZ, [0, 2, 4].map((i) => srgbLin(parseInt(h.slice(i, i + 2), 16) / 255)) as Vec);
    }
    const nums = (t: string) => t.split(/[\s,/]+/).filter(Boolean).map((x) => (x.endsWith("%") ? parseFloat(x) / 100 : parseFloat(x)));
    if ((m = /^rgba?\(([^)]*)\)$/.exec(s))) {
        const v = m[1].split(/[\s,/]+/).filter(Boolean).slice(0, 3).map((x) => (x.endsWith("%") ? parseFloat(x) / 100 : parseFloat(x) / 255));
        return mul(SRGB_TO_XYZ, v.map(srgbLin) as Vec);
    }
    if ((m = /^color\(\s*(srgb|display-p3)\s+([^)]*)\)$/.exec(s))) {
        const v = nums(m[2]).slice(0, 3).map(srgbLin) as Vec;
        return mul(m[1] === "srgb" ? SRGB_TO_XYZ : P3_TO_XYZ, v);
    }
    if ((m = /^(oklch|oklab)\(([^)]*)\)$/.exec(s))) {
        const v = nums(m[2]);
        const L = v[0];
        let [, a, b] = v;
        if (m[1] === "oklch") {
            const h = (v[2] * Math.PI) / 180;
            [a, b] = [v[1] * Math.cos(h), v[1] * Math.sin(h)];
        }
        const lms = mul(LMS_TO_XYZ_FROM_OKLAB.lab2lms, [L, a, b]).map((x) => x ** 3) as Vec;
        return mul(LMS_TO_XYZ_FROM_OKLAB.lms2xyz, lms);
    }
    throw new Error("Enter a colour as #hex, rgb(), color(display-p3 r g b) or oklch(L C H).");
}

export function checkColorGamut(fields: Fields): string {
    const colors = (fields.colors ?? fields.color ?? "").split(/\n|;/).map((c) => c.trim()).filter(Boolean);
    if (!colors.length) throw new Error("Enter at least one colour.");
    const eps = 1e-4;
    return colors
        .map((c) => {
            const xyz = parseColorToXyz(c);
            const res = Object.entries(XYZ_TO).map(([space, m]) => {
                const lin = mul(m, xyz);
                const inside = lin.every((x) => x >= -eps && x <= 1 + eps);
                return { space, inside, values: lin.map((x) => srgbGam(x)) };
            });
            const label = { srgb: "sRGB", p3: "Display P3", rec2020: "Rec. 2020" } as Record<string, string>;
            const srgb = res[0].values.map((x) => Math.round(Math.min(1, Math.max(0, x)) * 255));
            const fallback = `#${srgb.map((x) => x.toString(16).padStart(2, "0")).join("")}`;
            return [
                c,
                ...res.map((r) => `  ${label[r.space].padEnd(11)} ${r.inside ? "inside" : "outside"}  (${r.values.map((x) => x.toFixed(4)).join(", ")})`),
                res[0].inside ? "  Safe on every screen." : `  Clipped sRGB fallback: ${fallback}`,
            ].join("\n");
        })
        .join("\n\n");
}

/* ---------- RSS / Atom ---------- */

const decodeEntities = (s: string) =>
    s
        .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;|&apos;/g, "'")
        .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
        .replace(/&amp;/g, "&");

const pick = (xml: string, tag: string) => {
    const m = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, "i").exec(xml);
    return m ? decodeEntities(m[1]).trim() : "";
};

export interface FeedItem {
    title: string;
    link: string;
    date: string;
    summary: string;
}

export function parseFeed(xml: string): { title: string; items: FeedItem[] } {
    const isAtom = /<feed\b/i.test(xml);
    if (!isAtom && !/<rss\b|<rdf:RDF\b|<channel\b/i.test(xml)) throw new Error("This is not an RSS or Atom feed.");
    const head = xml.split(isAtom ? /<entry\b/i : /<item\b/i)[0];
    const title = pick(head, "title") || "Untitled feed";
    const items = [...xml.matchAll(isAtom ? /<entry\b[^>]*>([\s\S]*?)<\/entry>/gi : /<item\b[^>]*>([\s\S]*?)<\/item>/gi)].map((m) => {
        const body = m[1];
        const link = isAtom ? (/<link\b[^>]*href=["']([^"']+)["']/i.exec(body)?.[1] ?? "") : pick(body, "link") || pick(body, "guid");
        const summary = (pick(body, "description") || pick(body, "summary") || pick(body, "content"))
            .replace(/<[^>]+>/g, " ")
            .replace(/\s+/g, " ")
            .trim();
        return { title: pick(body, "title").replace(/<[^>]+>/g, "") || "(no title)", link, date: pick(body, "pubDate") || pick(body, "updated") || pick(body, "published") || pick(body, "dc:date"), summary: summary.length > 280 ? `${summary.slice(0, 277)}…` : summary };
    });
    return { title, items };
}

export function viewFeed(fields: Fields): string {
    const { title, items } = parseFeed(fields.xml ?? fields.text ?? "");
    if (!items.length) return `${title}\n\nThe feed has no items.`;
    return [`${title} – ${items.length} items`, "", ...items.map((it, i) => [`${i + 1}. ${it.title}`, it.date ? `   ${it.date}` : "", it.link ? `   ${it.link}` : "", it.summary ? `   ${it.summary}` : ""].filter(Boolean).join("\n"))].join("\n\n");
}
