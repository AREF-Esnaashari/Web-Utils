/**
 * DOM-free random generators. All randomness comes from the Web Crypto
 * getRandomValues API with rejection sampling, so every value is uniform and
 * unpredictable. Each generator takes raw string fields and returns text.
 */

type Fields = Record<string, string>;

function intField(fields: Fields, key: string, label: string, min: number, max: number, fallback: number): number {
    const raw = (fields[key] ?? "").trim();
    if (raw === "") return fallback;
    const value = Number(raw);
    if (!Number.isInteger(value) || value < min || value > max) throw new Error(`${label} must be a whole number from ${min} to ${max}.`);
    return value;
}

function randomBytes(length: number): Uint8Array {
    const bytes = new Uint8Array(length);
    for (let i = 0; i < length; i += 65536) crypto.getRandomValues(bytes.subarray(i, Math.min(length, i + 65536)));
    return bytes;
}

/** Uniform integer in [0, n) without modulo bias. */
export function randomBelow(n: number): number {
    if (!Number.isInteger(n) || n < 1 || n > 2 ** 32) throw new Error("Range must be between 1 and 2^32.");
    const limit = Math.floor(2 ** 32 / n) * n;
    const buf = new Uint32Array(1);
    for (;;) {
        crypto.getRandomValues(buf);
        if (buf[0] < limit) return buf[0] % n;
    }
}

/** Uniform integer in [min, max] for ranges wider than 2^32, using 53 random bits. */
function randomInRange(min: number, max: number): number {
    const span = max - min + 1;
    if (span <= 2 ** 32) return min + randomBelow(span);
    const buf = new Uint32Array(2);
    for (;;) {
        crypto.getRandomValues(buf);
        const r = (buf[0] & 0x1fffff) * 2 ** 32 + buf[1];
        const limit = Math.floor(2 ** 53 / span) * span;
        if (r < limit) return min + (r % span);
    }
}

function pickString(alphabet: string, length: number): string {
    const chars = [...alphabet];
    let out = "";
    for (let i = 0; i < length; i++) out += chars[randomBelow(chars.length)];
    return out;
}

export function shuffle<T>(items: T[]): T[] {
    const out = [...items];
    for (let i = out.length - 1; i > 0; i--) {
        const j = randomBelow(i + 1);
        [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
}

const hex = (bytes: Uint8Array) => Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");

// ---------------------------------------------------------------- IDs

export function uuidV4(): string {
    const b = randomBytes(16);
    b[6] = (b[6] & 0x0f) | 0x40;
    b[8] = (b[8] & 0x3f) | 0x80;
    const h = hex(b);
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

export function uuidV7(now = Date.now()): string {
    const b = randomBytes(16);
    let ms = now;
    for (let i = 5; i >= 0; i--) {
        b[i] = ms % 256;
        ms = Math.floor(ms / 256);
    }
    b[6] = (b[6] & 0x0f) | 0x70;
    b[8] = (b[8] & 0x3f) | 0x80;
    const h = hex(b);
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

export function generateUuids(fields: Fields): string {
    const count = intField(fields, "count", "Count", 1, 1000, 5);
    const version = fields.version || "v4";
    const ids = Array.from({ length: count }, () => (version === "v7" ? uuidV7() : version === "nil" ? "00000000-0000-0000-0000-000000000000" : uuidV4()));
    return ids
        .map((id) => (fields.hyphens === "no" ? id.replace(/-/g, "") : id))
        .map((id) => (fields.case === "upper" ? id.toUpperCase() : id))
        .map((id) => (fields.format === "braces" ? `{${id}}` : fields.format === "urn" ? `urn:uuid:${id}` : id))
        .join("\n");
}

const NANOID_ALPHABETS: Record<string, string> = {
    urlsafe: "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict",
    alphanumeric: "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
    lowercase: "0123456789abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    nolookalikes: "346789ABCDEFGHJKLMNPQRTUVWXYabcdefghijkmnpqrtwxyz",
};

export function generateNanoids(fields: Fields): string {
    const count = intField(fields, "count", "Count", 1, 1000, 5);
    const size = intField(fields, "size", "Length", 2, 256, 21);
    const custom = (fields.custom ?? "").trim();
    const alphabet = custom || NANOID_ALPHABETS[fields.alphabet || "urlsafe"] || NANOID_ALPHABETS.urlsafe;
    if (new Set(alphabet).size < 2) throw new Error("The alphabet needs at least two different characters.");
    return Array.from({ length: count }, () => pickString([...new Set(alphabet)].join(""), size)).join("\n");
}

// ---------------------------------------------------------------- Strings, hex and bytes

const CHARSETS: Record<string, string> = {
    alnum: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
    all: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-_=+[]{};:,.?/",
    letters: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
    lower: "abcdefghijklmnopqrstuvwxyz0123456789",
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
    digits: "0123456789",
    hex: "0123456789abcdef",
};

export function generateRandomStrings(fields: Fields): string {
    const length = intField(fields, "length", "Length", 1, 4096, 16);
    const count = intField(fields, "count", "Count", 1, 1000, 5);
    let alphabet = (fields.custom ?? "").trim() || CHARSETS[fields.charset || "alnum"] || CHARSETS.alnum;
    if (fields.ambiguous === "exclude") alphabet = alphabet.replace(/[0O1lIo]/g, "");
    if (new Set(alphabet).size < 2) throw new Error("The character set needs at least two different characters.");
    return Array.from({ length: count }, () => pickString([...new Set(alphabet)].join(""), length)).join("\n");
}

export function generateRandomHex(fields: Fields): string {
    const digits = intField(fields, "length", "Hex digits", 1, 8192, 32);
    const count = intField(fields, "count", "Count", 1, 1000, 5);
    return Array.from({ length: count }, () => {
        let value = hex(randomBytes(Math.ceil(digits / 2))).slice(0, digits);
        if (fields.case === "upper") value = value.toUpperCase();
        return fields.prefix === "0x" ? `0x${value}` : fields.prefix === "#" ? `#${value}` : value;
    }).join("\n");
}

function base64(bytes: Uint8Array): string {
    let binary = "";
    for (const b of bytes) binary += String.fromCharCode(b);
    return btoa(binary);
}

export function generateRandomBytes(fields: Fields): string {
    const length = intField(fields, "length", "Number of bytes", 1, 65536, 32);
    const bytes = randomBytes(length);
    switch (fields.format || "hex") {
        case "base64":
            return base64(bytes);
        case "base64url":
            return base64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
        case "array":
            return `[${Array.from(bytes).join(", ")}]`;
        case "c":
            return `{ ${Array.from(bytes, (b) => `0x${b.toString(16).padStart(2, "0")}`).join(", ")} }`;
        case "binary":
            return Array.from(bytes, (b) => b.toString(2).padStart(8, "0")).join(" ");
        default:
            return hex(bytes);
    }
}

export function generateBackupCodes(fields: Fields): string {
    const count = intField(fields, "count", "Number of codes", 1, 100, 10);
    const length = intField(fields, "length", "Characters per code", 4, 32, 10);
    const alphabet = fields.charset === "digits" ? "0123456789" : "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
    const group = intField(fields, "group", "Group size (0 = none)", 0, 32, 5);
    const seen = new Set<string>();
    while (seen.size < count) {
        const code = pickString(alphabet, length);
        seen.add(group > 0 ? code.replace(new RegExp(`(.{${group}})(?=.)`, "g"), "$1-") : code);
    }
    return [...seen].join("\n");
}

// ---------------------------------------------------------------- Numbers and dice

export function generateRandomNumbers(fields: Fields): string {
    const min = Number((fields.min ?? "").trim() || 1);
    const max = Number((fields.max ?? "").trim() || 100);
    if (!Number.isFinite(min) || !Number.isFinite(max)) throw new Error("Minimum and maximum must be numbers.");
    if (min > max) throw new Error("Minimum must not be greater than maximum.");
    const count = intField(fields, "count", "Count", 1, 10000, 1);
    const decimals = intField(fields, "decimals", "Decimal places", 0, 10, 0);
    const scale = 10 ** decimals;
    const lo = Math.ceil(min * scale);
    const hi = Math.floor(max * scale);
    if (lo > hi) throw new Error("No numbers with that many decimals fit between the minimum and maximum.");
    if (hi - lo > Number.MAX_SAFE_INTEGER - 1) throw new Error("That range is too large.");
    const unique = fields.unique === "yes";
    if (unique && hi - lo + 1 < count) throw new Error(`There are only ${hi - lo + 1} distinct values in that range.`);
    const out: number[] = [];
    const seen = new Set<number>();
    while (out.length < count) {
        const n = randomInRange(lo, hi);
        if (unique && seen.has(n)) continue;
        seen.add(n);
        out.push(n);
    }
    if (fields.sort === "asc") out.sort((a, b) => a - b);
    if (fields.sort === "desc") out.sort((a, b) => b - a);
    return out.map((n) => (n / scale).toFixed(decimals)).join(fields.separator === "comma" ? ", " : "\n");
}

export function rollDice(fields: Fields): string {
    const notation = (fields.notation ?? "").replace(/\s/g, "").toLowerCase() || "1d6";
    const rolls = intField(fields, "rolls", "Number of rolls", 1, 100, 1);
    const terms = notation.match(/[+-]?[^+-]+/g);
    if (!terms) throw new Error("Enter dice notation such as 2d6+3 or d20.");
    const parsed = terms.map((term) => {
        const sign = term.startsWith("-") ? -1 : 1;
        const body = term.replace(/^[+-]/, "");
        const dice = /^(\d*)d(\d+|%)(?:(kh|kl)(\d+))?$/.exec(body);
        if (dice) {
            const n = Number(dice[1] || 1);
            const sides = dice[2] === "%" ? 100 : Number(dice[2]);
            if (n < 1 || n > 1000) throw new Error("Roll between 1 and 1000 dice at a time.");
            if (sides < 2 || sides > 1_000_000) throw new Error("Dice need between 2 and 1,000,000 sides.");
            const keep = dice[3] ? Number(dice[4]) : n;
            if (keep < 1 || keep > n) throw new Error("Keep count must be between 1 and the number of dice.");
            return { sign, n, sides, keep, mode: dice[3] as "kh" | "kl" | undefined };
        }
        if (/^\d+$/.test(body)) return { sign, flat: Number(body) };
        throw new Error(`"${term}" is not valid dice notation. Use forms like 3d6, d20, 4d6kh3 or +2.`);
    });
    const lines: string[] = [];
    for (let r = 0; r < rolls; r++) {
        let total = 0;
        const parts: string[] = [];
        for (const p of parsed) {
            if ("flat" in p) {
                total += p.sign * (p.flat ?? 0);
                parts.push(`${p.sign < 0 ? "−" : "+"}${p.flat}`);
                continue;
            }
            const faces = Array.from({ length: p.n }, () => 1 + randomBelow(p.sides));
            const sorted = [...faces].sort((a, b) => (p.mode === "kl" ? a - b : b - a));
            const kept = p.mode ? sorted.slice(0, p.keep) : faces;
            const sum = kept.reduce((s, f) => s + f, 0);
            total += p.sign * sum;
            parts.push(`${p.sign < 0 ? "−" : "+"}${p.n}d${p.sides}${p.mode ? `${p.mode}${p.keep}` : ""} [${faces.join(", ")}]`);
        }
        lines.push(`${rolls > 1 ? `Roll ${r + 1}: ` : ""}${total}   ${parts.join(" ").replace(/^\+/, "")}`);
    }
    return lines.join("\n");
}

// ---------------------------------------------------------------- Network and colours

export function generateRandomAddresses(fields: Fields): string {
    const count = intField(fields, "count", "Count", 1, 1000, 5);
    const type = fields.type || "ipv4";
    const make = () => {
        if (type === "ipv6") {
            const b = randomBytes(16);
            return Array.from({ length: 8 }, (_, i) => ((b[i * 2] << 8) | b[i * 2 + 1]).toString(16)).join(":");
        }
        if (type === "mac") {
            const b = randomBytes(6);
            b[0] = (b[0] & 0xfc) | 0x02;
            return Array.from(b, (x) => x.toString(16).padStart(2, "0")).join(fields.separator === "-" ? "-" : ":").toUpperCase();
        }
        if (type === "private") {
            const pick = randomBelow(3);
            if (pick === 0) return `10.${randomBelow(256)}.${randomBelow(256)}.${1 + randomBelow(254)}`;
            if (pick === 1) return `172.${16 + randomBelow(16)}.${randomBelow(256)}.${1 + randomBelow(254)}`;
            return `192.168.${randomBelow(256)}.${1 + randomBelow(254)}`;
        }
        for (;;) {
            const o = [1 + randomBelow(223), randomBelow(256), randomBelow(256), 1 + randomBelow(254)];
            const reserved = o[0] === 10 || o[0] === 127 || o[0] === 0 || (o[0] === 172 && o[1] >= 16 && o[1] < 32) || (o[0] === 192 && o[1] === 168) || (o[0] === 169 && o[1] === 254) || (o[0] === 100 && o[1] >= 64 && o[1] < 128);
            if (!reserved) return o.join(".");
        }
    };
    return Array.from({ length: count }, make).join("\n");
}

export function generateRandomColors(fields: Fields): string {
    const count = intField(fields, "count", "Count", 1, 500, 8);
    const format = fields.format || "hex";
    return Array.from({ length: count }, () => {
        const [r, g, b] = randomBytes(3);
        if (format === "rgb") return `rgb(${r}, ${g}, ${b})`;
        if (format === "hsl") {
            const max = Math.max(r, g, b) / 255;
            const min = Math.min(r, g, b) / 255;
            const l = (max + min) / 2;
            const d = max - min;
            const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
            let h = 0;
            if (d) {
                const [rr, gg, bb] = [r / 255, g / 255, b / 255];
                h = max === rr ? ((gg - bb) / d) % 6 : max === gg ? (bb - rr) / d + 2 : (rr - gg) / d + 4;
                h = Math.round(h * 60 + 360) % 360;
            }
            return `hsl(${h}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
        }
        return `#${[r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("")}`;
    }).join("\n");
}

// ---------------------------------------------------------------- Names and lorem ipsum

const FIRST = ["Ava", "Liam", "Maya", "Noah", "Zara", "Ethan", "Leah", "Omar", "Iris", "Leo", "Nina", "Arjun", "Chloe", "Mateo", "Sofia", "Kai", "Amara", "Lucas", "Priya", "Jonah", "Elena", "Hugo", "Aisha", "Felix", "Hana", "Diego", "Freya", "Ravi", "Mila", "Theo", "Yara", "Isaac", "Lena", "Sami", "Clara", "Marco", "Ines", "Kofi", "Rosa", "Aiden", "Mei", "Oscar", "Naomi", "Tariq", "Julia", "Emil", "Lola", "Ken", "Alma", "Ivan"];
const LAST = ["Smith", "Garcia", "Chen", "Patel", "Kim", "Nguyen", "Muller", "Silva", "Okafor", "Rossi", "Kowalski", "Haddad", "Tanaka", "Novak", "Ivanova", "Johansson", "Dubois", "Fernandez", "Sato", "Mensah", "Brown", "Lopez", "Singh", "Cohen", "Murphy", "Costa", "Wagner", "Ali", "Moreau", "Yilmaz", "Reyes", "Andersen", "Popescu", "Khan", "Bianchi", "Park", "Oliveira", "Schmidt", "Nakamura", "Hughes", "Bauer", "Sharma", "Torres", "Lindqvist", "Adeyemi", "Kaur", "Romano", "Walsh", "Vargas", "Ito"];

export function generateRandomNames(fields: Fields): string {
    const count = intField(fields, "count", "Count", 1, 1000, 10);
    return Array.from({ length: count }, () => {
        const first = FIRST[randomBelow(FIRST.length)];
        const last = LAST[randomBelow(LAST.length)];
        return fields.format === "first" ? first : fields.format === "last-first" ? `${last}, ${first}` : `${first} ${last}`;
    }).join("\n");
}

const LOREM = "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum".split(" ");

function loremSentence(): string {
    const n = 6 + randomBelow(10);
    const words = Array.from({ length: n }, () => LOREM[randomBelow(LOREM.length)]);
    if (n > 8) words[3 + randomBelow(n - 6)] += ",";
    const s = words.join(" ");
    return `${s[0].toUpperCase()}${s.slice(1)}.`;
}

export function generateLorem(fields: Fields): string {
    const unit = fields.unit || "paragraphs";
    const count = intField(fields, "count", "Count", 1, 1000, 3);
    const classic = fields.start !== "no";
    const opener = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.";
    let out: string;
    if (unit === "words") {
        const words = Array.from({ length: count }, () => LOREM[randomBelow(LOREM.length)]);
        if (classic) LOREM.slice(0, Math.min(5, count)).forEach((w, i) => (words[i] = w));
        out = words.join(" ");
        out = `${out[0].toUpperCase()}${out.slice(1)}.`;
    } else if (unit === "sentences") {
        const sentences = Array.from({ length: count }, loremSentence);
        if (classic) sentences[0] = opener;
        out = sentences.join(" ");
    } else {
        const paragraphs = Array.from({ length: count }, () => Array.from({ length: 4 + randomBelow(4) }, loremSentence).join(" "));
        if (classic) paragraphs[0] = `${opener} ${paragraphs[0]}`;
        out = paragraphs.join("\n\n");
    }
    return fields.html === "yes" && unit === "paragraphs" ? out.split("\n\n").map((p) => `<p>${p}</p>`).join("\n") : out;
}

// ---------------------------------------------------------------- Picking from a list

export function pickFromList(text: string, values: Record<string, string>): string {
    const items = text.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    if (!items.length) return "";
    const count = intField(values, "count", "How many", 1, 10000, 1);
    if (values.repeat !== "true" && count > items.length) throw new Error(`The list only has ${items.length} items. Allow repeats or pick fewer.`);
    const picked = values.repeat === "true" ? Array.from({ length: count }, () => items[randomBelow(items.length)]) : shuffle(items).slice(0, count);
    return picked.join("\n");
}

export function makeTeams(text: string, values: Record<string, string>): string {
    const people = text.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    if (!people.length) return "";
    const by = values.by === "size" ? "size" : "count";
    const n = intField(values, "n", by === "size" ? "Team size" : "Number of teams", 1, 1000, 2);
    const teamCount = by === "size" ? Math.ceil(people.length / n) : n;
    if (teamCount > people.length) throw new Error(`You can't make ${teamCount} teams from ${people.length} people.`);
    const teams: string[][] = Array.from({ length: teamCount }, () => []);
    shuffle(people).forEach((p, i) => teams[i % teamCount].push(p));
    return teams.map((t, i) => `Team ${i + 1} (${t.length})\n${t.map((p) => `  ${p}`).join("\n")}`).join("\n\n");
}
