/**
 * DOM-free inspectors for security-related text: JWTs, card numbers, hashes,
 * look-alike characters, redaction, HTTP security headers, URLs, email
 * headers and IBANs. Nothing is sent anywhere; inputs are only parsed.
 */
import type { StatRow } from "@/lib/text-stats";

type Opts = Record<string, string>;

const on = (opts: Opts, key: string) => opts[key] === "true";
const lines = (text: string) => text.split(/\r?\n/);

// ---------------------------------------------------------------- JWT

function b64urlJson(part: string, label: string): Record<string, unknown> {
    const b64 = part.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(part.length / 4) * 4, "=");
    let text: string;
    try {
        const binary = atob(b64);
        text = new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(binary, (c) => c.charCodeAt(0)));
    } catch {
        throw new Error(`The ${label} is not valid Base64URL.`);
    }
    try {
        const value = JSON.parse(text) as unknown;
        if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error();
        return value as Record<string, unknown>;
    } catch {
        throw new Error(`The ${label} is not a JSON object.`);
    }
}

export function parseJwt(token: string): { header: Record<string, unknown>; payload: Record<string, unknown>; signature: string } {
    const clean = token.trim().replace(/^Bearer\s+/i, "");
    const parts = clean.split(".");
    if (parts.length === 5) throw new Error("This looks like an encrypted JWE (5 parts); only signed JWTs (3 parts) can be read without the key.");
    if (parts.length !== 3) throw new Error("A JWT has three parts separated by dots: header.payload.signature.");
    return { header: b64urlJson(parts[0], "header"), payload: b64urlJson(parts[1], "payload"), signature: parts[2] };
}

const isoTime = (seconds: unknown) => (typeof seconds === "number" ? `${new Date(seconds * 1000).toISOString()} (${seconds})` : "not set");

function relative(seconds: number, now: number): string {
    const diff = seconds - now;
    const abs = Math.abs(diff);
    const span = abs < 60 ? `${abs} s` : abs < 3600 ? `${Math.round(abs / 60)} min` : abs < 86400 ? `${(abs / 3600).toFixed(1)} h` : `${(abs / 86400).toFixed(1)} days`;
    return diff >= 0 ? `in ${span}` : `${span} ago`;
}

export function decodeJwt(text: string): string {
    if (!text.trim()) return "";
    const { header, payload, signature } = parseJwt(text);
    const notes: string[] = [];
    for (const key of ["iat", "nbf", "exp"]) if (typeof payload[key] === "number") notes.push(`${key}: ${isoTime(payload[key])}`);
    return [
        "Header:",
        JSON.stringify(header, null, 2),
        "",
        "Payload:",
        JSON.stringify(payload, null, 2),
        "",
        `Signature: ${signature ? `${signature.length} characters (not verified)` : "none (unsigned token)"}`,
        ...(notes.length ? ["", ...notes] : []),
    ].join("\n");
}

export function inspectJwtExpiry(text: string, now = Math.floor(Date.now() / 1000)): StatRow[] {
    if (!text.trim()) return [];
    const { header, payload } = parseJwt(text);
    const exp = typeof payload.exp === "number" ? payload.exp : null;
    const nbf = typeof payload.nbf === "number" ? payload.nbf : null;
    const iat = typeof payload.iat === "number" ? payload.iat : null;
    let status = "No expiry (exp) claim";
    if (exp !== null) status = exp <= now ? "Expired" : nbf !== null && nbf > now ? "Not valid yet" : "Valid";
    else if (nbf !== null && nbf > now) status = "Not valid yet";
    const rows: StatRow[] = [
        { label: "Status", value: status, primary: true },
        { label: "Expires (exp)", value: exp === null ? "not set" : `${isoTime(exp)}, ${relative(exp, now)}`, primary: true },
        { label: "Not before (nbf)", value: nbf === null ? "not set" : `${isoTime(nbf)}, ${relative(nbf, now)}` },
        { label: "Issued at (iat)", value: iat === null ? "not set" : `${isoTime(iat)}, ${relative(iat, now)}` },
    ];
    if (exp !== null && iat !== null) rows.push({ label: "Total lifetime", value: `${((exp - iat) / 3600).toFixed(2)} hours` });
    rows.push({ label: "Algorithm", value: String(header.alg ?? "not set") + (header.alg === "none" ? " (unsigned, do not trust)" : "") });
    for (const key of ["iss", "sub", "aud"]) if (payload[key] !== undefined) rows.push({ label: key, value: typeof payload[key] === "string" ? (payload[key] as string) : JSON.stringify(payload[key]) });
    return rows;
}

// ---------------------------------------------------------------- Luhn

export function luhnValid(digits: string): boolean {
    let sum = 0;
    for (let i = 0; i < digits.length; i++) {
        let d = Number(digits[digits.length - 1 - i]);
        if (i % 2 === 1) {
            d *= 2;
            if (d > 9) d -= 9;
        }
        sum += d;
    }
    return digits.length > 1 && sum % 10 === 0;
}

function cardBrand(d: string): string {
    if (/^4/.test(d)) return "Visa";
    if (/^(5[1-5]|2(2[2-9][1-9]|2[3-9]\d|[3-6]\d\d|7[01]\d|720))/.test(d)) return "Mastercard";
    if (/^3[47]/.test(d)) return "American Express";
    if (/^(6011|65|64[4-9]|622)/.test(d)) return "Discover";
    if (/^35(2[89]|[3-8])/.test(d)) return "JCB";
    if (/^3(0[0-5]|[68])/.test(d)) return "Diners Club";
    if (/^(50|5[6-9]|6)/.test(d)) return "Maestro";
    if (/^62/.test(d)) return "UnionPay";
    return "Unknown";
}

export function validateLuhn(text: string): string {
    return lines(text)
        .filter((l) => l.trim())
        .map((line) => {
            const digits = line.replace(/[\s-]/g, "");
            if (!/^\d+$/.test(digits)) return `✗ Not a number: ${line.trim()}`;
            const masked = digits.length > 8 ? `${digits.slice(0, 4)} •••• ${digits.slice(-4)}` : digits;
            const ok = luhnValid(digits);
            return `${ok ? "✓ Passes" : "✗ Fails"} Luhn check: ${masked} (${digits.length} digits, ${cardBrand(digits)})`;
        })
        .join("\n");
}

// ---------------------------------------------------------------- Hash identifier

export function identifyHash(text: string): string {
    return lines(text)
        .filter((l) => l.trim())
        .map((raw) => {
            const h = raw.trim();
            const guesses: string[] = [];
            if (/^\$2[abxy]?\$\d{2}\$[./A-Za-z0-9]{53}$/.test(h)) guesses.push("bcrypt");
            else if (/^\$argon2(id|i|d)\$/.test(h)) guesses.push(`Argon2${h.split("$")[1].slice(6)}`);
            else if (/^\$6\$/.test(h)) guesses.push("SHA-512 crypt (Linux shadow)");
            else if (/^\$5\$/.test(h)) guesses.push("SHA-256 crypt");
            else if (/^\$1\$/.test(h)) guesses.push("MD5 crypt");
            else if (/^\$y\$/.test(h)) guesses.push("yescrypt");
            else if (/^\$scrypt\$|^\$7\$/.test(h)) guesses.push("scrypt");
            else if (/^pbkdf2_sha256\$/.test(h)) guesses.push("PBKDF2-SHA256 (Django)");
            else if (/^\{SSHA\}/i.test(h)) guesses.push("Salted SHA-1 (LDAP SSHA)");
            else if (/^[a-f0-9]+$/i.test(h)) {
                const byLength: Record<number, string[]> = {
                    8: ["CRC-32", "Adler-32"],
                    16: ["MySQL 3.x", "half MD5", "SipHash"],
                    32: ["MD5", "NTLM", "MD4", "LM"],
                    40: ["SHA-1", "RIPEMD-160", "MySQL 4.1+ (without *)"],
                    56: ["SHA-224", "SHA3-224"],
                    64: ["SHA-256", "SHA3-256", "BLAKE2s", "BLAKE3"],
                    96: ["SHA-384", "SHA3-384"],
                    128: ["SHA-512", "SHA3-512", "BLAKE2b", "Whirlpool"],
                };
                guesses.push(...(byLength[h.length] ?? []));
            } else if (/^\*[A-F0-9]{40}$/i.test(h)) guesses.push("MySQL 4.1+ PASSWORD()");
            else if (/^[A-Za-z0-9+/]{43}=$/.test(h)) guesses.push("SHA-256 (Base64)");
            else if (/^[A-Za-z0-9+/]{27}=$/.test(h)) guesses.push("SHA-1 (Base64)");
            else if (/^[A-Za-z0-9+/]{22}==$/.test(h)) guesses.push("MD5 (Base64)");
            else if (/^[A-Za-z0-9+/]{86}==$/.test(h)) guesses.push("SHA-512 (Base64)");
            const shown = h.length > 40 ? `${h.slice(0, 20)}…${h.slice(-8)}` : h;
            return `${shown}\n  ${guesses.length ? `Possible: ${guesses.join(", ")}` : "No common hash format matches"} (${h.length} characters)`;
        })
        .join("\n\n");
}

// ---------------------------------------------------------------- Homoglyphs

const CONFUSABLES: Record<string, string> = {
    а: "a", е: "e", о: "o", р: "p", с: "c", у: "y", х: "x", і: "i", ј: "j", ѕ: "s", һ: "h", ԁ: "d", ԛ: "q", ԝ: "w", ɡ: "g",
    А: "A", В: "B", Е: "E", К: "K", М: "M", Н: "H", О: "O", Р: "P", С: "C", Т: "T", Х: "X", І: "I", Ј: "J", Ѕ: "S",
    α: "a", ο: "o", ν: "v", ρ: "p", τ: "t", υ: "u", ι: "i", κ: "k", Α: "A", Β: "B", Ε: "E", Ζ: "Z", Η: "H", Ι: "I", Κ: "K", Μ: "M", Ν: "N", Ο: "O", Ρ: "P", Τ: "T", Υ: "Y", Χ: "X",
    "ⅼ": "l", "ǀ": "l", "Ɩ": "l", "０": "0", "１": "1", "ｏ": "o", "ａ": "a", "ｅ": "e", "\u0131": "i", "ℓ": "l", "ℯ": "e",
};

function scriptOf(ch: string): string {
    if (/\p{Script=Latin}/u.test(ch)) return "Latin";
    if (/\p{Script=Cyrillic}/u.test(ch)) return "Cyrillic";
    if (/\p{Script=Greek}/u.test(ch)) return "Greek";
    if (/\p{Script=Armenian}/u.test(ch)) return "Armenian";
    if (/\p{Script=Han}/u.test(ch)) return "Han";
    if (/\p{Script=Arabic}/u.test(ch)) return "Arabic";
    if (/\p{Script=Hebrew}/u.test(ch)) return "Hebrew";
    if (/\p{L}/u.test(ch)) return "Other";
    return "";
}

export function detectHomoglyphs(text: string): string {
    if (!text.trim()) return "";
    const report: string[] = [];
    const findings: string[] = [];
    for (const ch of text) {
        const cp = ch.codePointAt(0)!;
        if (CONFUSABLES[ch]) findings.push(`"${ch}" U+${cp.toString(16).toUpperCase().padStart(4, "0")} (${scriptOf(ch) || "symbol"}) looks like "${CONFUSABLES[ch]}"`);
        else if (/[\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/.test(ch)) findings.push(`Invisible or direction control character U+${cp.toString(16).toUpperCase().padStart(4, "0")}`);
    }
    const mixed = (text.match(/[\p{L}\p{M}]+/gu) ?? []).filter((word) => new Set([...word].map(scriptOf).filter(Boolean)).size > 1);
    report.push(findings.length ? `${findings.length} suspicious character(s):\n${[...new Set(findings)].map((f) => `  • ${f}`).join("\n")}` : "No known look-alike or invisible characters found.");
    report.push(mixed.length ? `Words mixing scripts: ${[...new Set(mixed)].join(", ")}` : "No words mix scripts.");
    const skeleton = [...text].map((ch) => CONFUSABLES[ch] ?? ch).join("").replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g, "");
    if (skeleton !== text) report.push(`Plain-Latin reading:\n${skeleton}`);
    return report.join("\n\n");
}

// ---------------------------------------------------------------- Redaction

const REDACT: Record<string, RegExp> = {
    emails: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g,
    cards: /\b(?:\d[ -]?){12,18}\d\b/g,
    phones: /(?<![\w.])(?:\+?\d{1,3}[ .-]?)?(?:\(\d{2,4}\)[ .-]?)?\d{3,4}[ .-]?\d{3,4}(?:[ .-]?\d{2,4})?(?![\w.])/g,
    ips: /\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g,
    urls: /\bhttps?:\/\/[^\s<>"']+/gi,
    ssn: /\b\d{3}-\d{2}-\d{4}\b/g,
};

export function redactText(text: string, opts: Opts): string {
    const style = opts.style || "label";
    const mask = (kind: string, match: string) => (style === "blocks" ? "█".repeat(Math.min(match.length, 12)) : style === "stars" ? "*".repeat(match.length) : `[${kind.toUpperCase()}]`);
    let out = text;
    const custom = (opts.words ?? "").split(",").map((w) => w.trim()).filter(Boolean);
    for (const word of custom) out = out.replace(new RegExp(word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), (m) => mask("redacted", m));
    for (const [kind, re] of Object.entries(REDACT)) {
        if (!on(opts, kind)) continue;
        out = out.replace(re, (m) => (kind === "cards" && !luhnValid(m.replace(/\D/g, "")) ? m : kind === "phones" && m.replace(/\D/g, "").length < 7 ? m : mask(kind === "ips" ? "ip" : kind.replace(/s$/, ""), m)));
    }
    return out;
}

// ---------------------------------------------------------------- Security headers

function parseHeaders(text: string): Map<string, string> {
    const map = new Map<string, string>();
    for (const line of lines(text)) {
        const idx = line.indexOf(":");
        if (idx <= 0 || /^HTTP\//i.test(line)) continue;
        const key = line.slice(0, idx).trim().toLowerCase();
        const value = line.slice(idx + 1).trim();
        map.set(key, map.has(key) ? `${map.get(key)}, ${value}` : value);
    }
    return map;
}

export function analyzeSecurityHeaders(text: string): string {
    if (!text.trim()) return "";
    const h = parseHeaders(text);
    if (!h.size) throw new Error("Paste HTTP response headers, one 'Name: value' per line.");
    const out: string[] = [];
    let score = 0;
    const check = (name: string, good: (v: string) => string | null, missing: string) => {
        const v = h.get(name);
        if (v === undefined) return out.push(`✗ ${name}: missing. ${missing}`);
        const problem = good(v);
        if (problem) return out.push(`⚠ ${name}: ${v}\n    ${problem}`);
        score++;
        out.push(`✓ ${name}: ${v}`);
    };
    check("strict-transport-security", (v) => {
        const age = Number(/max-age=(\d+)/i.exec(v)?.[1] ?? 0);
        return age < 15552000 ? "max-age should be at least 15552000 (180 days)." : null;
    }, "Add Strict-Transport-Security: max-age=31536000; includeSubDomains.");
    check("content-security-policy", (v) => (/unsafe-inline|unsafe-eval/.test(v) && !/nonce-|sha256-/.test(v) ? "Allows unsafe-inline or unsafe-eval without nonces or hashes." : /default-src|script-src/.test(v) ? null : "Has no default-src or script-src directive."), "Add a Content-Security-Policy to limit where scripts and resources load from.");
    check("x-content-type-options", (v) => (v.toLowerCase() === "nosniff" ? null : "Should be exactly nosniff."), "Add X-Content-Type-Options: nosniff.");
    check("x-frame-options", (v) => (/^(deny|sameorigin)$/i.test(v) ? null : "Use DENY or SAMEORIGIN (or CSP frame-ancestors)."), h.get("content-security-policy")?.includes("frame-ancestors") ? "Covered by CSP frame-ancestors." : "Add X-Frame-Options: DENY or a CSP frame-ancestors directive.");
    check("referrer-policy", (v) => (/unsafe-url|no-referrer-when-downgrade/i.test(v) ? "This policy leaks full URLs to other sites." : null), "Add Referrer-Policy: strict-origin-when-cross-origin.");
    check("permissions-policy", () => null, "Add a Permissions-Policy to switch off features such as camera and geolocation.");
    check("cross-origin-opener-policy", () => null, "Consider Cross-Origin-Opener-Policy: same-origin.");
    for (const leak of ["server", "x-powered-by", "x-aspnet-version", "x-aspnetmvc-version"]) {
        const v = h.get(leak);
        if (v && /\d/.test(v)) out.push(`⚠ ${leak}: ${v}\n    Reveals software versions; consider removing it.`);
    }
    const cookies = h.get("set-cookie");
    if (cookies) {
        const flags = ["secure", "httponly", "samesite"].filter((f) => !new RegExp(f, "i").test(cookies));
        out.push(flags.length ? `⚠ set-cookie: missing ${flags.join(", ")} attribute(s).` : "✓ set-cookie: Secure, HttpOnly and SameSite present.");
    }
    return `Score: ${score} of 7 recommended headers set correctly.\n\n${out.join("\n")}`;
}

// ---------------------------------------------------------------- URL analysis

const SHORTENERS = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "buff.ly", "rebrand.ly", "cutt.ly", "shorturl.at", "tiny.cc", "rb.gy"];
const RISKY_TLDS = ["zip", "mov", "top", "xyz", "click", "country", "gq", "tk", "ml", "cf", "ga", "work", "rest", "cam", "loan"];
const BRANDS = ["paypal", "apple", "microsoft", "google", "amazon", "netflix", "facebook", "instagram", "whatsapp", "bank", "chase", "wellsfargo", "coinbase", "binance", "dhl", "fedex", "usps", "outlook", "office365", "icloud"];

export function analyzeUrl(text: string): string {
    return lines(text)
        .map((l) => l.trim())
        .filter(Boolean)
        .map((raw) => {
            let url: URL;
            try {
                url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `http://${raw}`);
            } catch {
                return `${raw}\n  ✗ Not a valid URL.`;
            }
            const flags: string[] = [];
            const host = url.hostname.toLowerCase();
            if (url.protocol === "http:") flags.push("Uses plain HTTP, not HTTPS.");
            if (!["http:", "https:"].includes(url.protocol)) flags.push(`Uses the ${url.protocol} scheme, which can run code or open apps.`);
            if (/^\d+\.\d+\.\d+\.\d+$|^\[/.test(host)) flags.push("Points at a raw IP address instead of a domain.");
            if (host.includes("xn--")) flags.push("Contains a Punycode (internationalized) label; check for look-alike letters.");
            if (url.username || url.password || raw.includes("@") && raw.indexOf("@") < raw.indexOf(host)) flags.push("Has text before an @ sign; the real host is what comes after it.");
            if (SHORTENERS.includes(host)) flags.push("Is a link shortener; the destination is hidden.");
            const tld = host.split(".").pop() ?? "";
            if (RISKY_TLDS.includes(tld)) flags.push(`Uses the .${tld} top-level domain, which is common in abuse.`);
            if (host.split(".").length > 4) flags.push("Has many subdomain levels.");
            if (host.length > 50 || url.href.length > 200) flags.push("Is unusually long.");
            if ((host.match(/-/g) ?? []).length >= 3) flags.push("Has many hyphens in the host name.");
            const registrable = host.split(".").slice(-2).join(".");
            const brand = BRANDS.find((b) => host.includes(b) && !registrable.startsWith(b));
            if (brand) flags.push(`Mentions "${brand}" outside the real domain (${registrable}).`);
            if (url.port && !["80", "443", ""].includes(url.port)) flags.push(`Uses a non-standard port (${url.port}).`);
            if (/\.(exe|scr|msi|bat|cmd|js|vbs|apk|dmg|iso|zip|rar)$/i.test(url.pathname)) flags.push("Links directly to a downloadable or executable file.");
            if (/(login|signin|verify|account|update|secure|wallet|password)/i.test(url.pathname + url.search) && flags.length) flags.push("Asks for login or account details.");
            const level = flags.length === 0 ? "No obvious warning signs" : flags.length <= 2 ? "Some warning signs" : "Many warning signs";
            return `${url.href}\n  Host: ${host}\n  ${level}${flags.length ? `:\n${flags.map((f) => `  • ${f}`).join("\n")}` : "."}`;
        })
        .join("\n\n");
}

// ---------------------------------------------------------------- Email headers

export function analyzeEmailHeaders(text: string): string {
    if (!text.trim()) return "";
    const unfolded = text.replace(/\r?\n[ \t]+/g, " ");
    const headers: [string, string][] = [];
    for (const line of unfolded.split(/\r?\n/)) {
        const m = /^([!-9;-~]+):\s*(.*)$/.exec(line);
        if (m) headers.push([m[1].toLowerCase(), m[2]]);
        else if (!line.trim()) break;
    }
    if (!headers.length) throw new Error("Paste the raw message headers (Received:, From:, Authentication-Results: and so on).");
    const get = (k: string) => headers.filter(([n]) => n === k).map(([, v]) => v);
    const out: string[] = [];
    for (const key of ["from", "reply-to", "return-path", "to", "subject", "date", "message-id"]) {
        const v = get(key)[0];
        if (v) out.push(`${key[0].toUpperCase()}${key.slice(1)}: ${v}`);
    }
    const auth = get("authentication-results").join("; ");
    const result = (mech: string) => new RegExp(`${mech}=(\\w+)`, "i").exec(auth)?.[1]?.toLowerCase() ?? "not found";
    out.push("", `SPF: ${result("spf")}`, `DKIM: ${result("dkim")}`, `DMARC: ${result("dmarc")}`);
    const fromDomain = /@([\w.-]+)/.exec(get("from")[0] ?? "")?.[1]?.toLowerCase();
    const replyDomain = /@([\w.-]+)/.exec(get("reply-to")[0] ?? "")?.[1]?.toLowerCase();
    const returnDomain = /@([\w.-]+)/.exec(get("return-path")[0] ?? "")?.[1]?.toLowerCase();
    const warnings: string[] = [];
    if (fromDomain && replyDomain && fromDomain !== replyDomain) warnings.push(`Reply-To domain (${replyDomain}) differs from From (${fromDomain}).`);
    if (fromDomain && returnDomain && !returnDomain.endsWith(fromDomain) && !fromDomain.endsWith(returnDomain)) warnings.push(`Return-Path domain (${returnDomain}) differs from From (${fromDomain}).`);
    for (const mech of ["spf", "dkim", "dmarc"]) if (["fail", "softfail", "permerror"].includes(result(mech))) warnings.push(`${mech.toUpperCase()} did not pass (${result(mech)}).`);
    const hops = get("received").reverse();
    if (hops.length) {
        out.push("", `Delivery path (${hops.length} hops, oldest first):`);
        let prev: number | null = null;
        hops.forEach((hop, i) => {
            const from = /from\s+(\S+)/i.exec(hop)?.[1] ?? "?";
            const by = /by\s+(\S+)/i.exec(hop)?.[1] ?? "?";
            const ip = /\[(\d{1,3}(?:\.\d{1,3}){3}|[0-9a-f:]+)\]/i.exec(hop)?.[1];
            const date = Date.parse(hop.split(";").pop()?.trim() ?? "");
            const delay = prev !== null && !Number.isNaN(date) ? `, +${Math.max(0, Math.round((date - prev) / 1000))} s` : "";
            if (!Number.isNaN(date)) prev = date;
            out.push(`  ${i + 1}. ${from}${ip ? ` [${ip}]` : ""} → ${by}${!Number.isNaN(date) ? ` at ${new Date(date).toISOString()}` : ""}${delay}`);
        });
    }
    if (warnings.length) out.push("", "Warnings:", ...warnings.map((w) => `  • ${w}`));
    return out.join("\n");
}

// ---------------------------------------------------------------- IBAN

const IBAN_LENGTHS: Record<string, number> = {
    AD: 24, AE: 23, AL: 28, AT: 20, AZ: 28, BA: 20, BE: 16, BG: 22, BH: 22, BR: 29, BY: 28, CH: 21, CR: 22, CY: 28, CZ: 24, DE: 22,
    DK: 18, DO: 28, EE: 20, EG: 29, ES: 24, FI: 18, FO: 18, FR: 27, GB: 22, GE: 22, GI: 23, GL: 18, GR: 27, GT: 28, HR: 21, HU: 28,
    IE: 22, IL: 23, IQ: 23, IS: 26, IT: 27, JO: 30, KW: 30, KZ: 20, LB: 28, LC: 32, LI: 21, LT: 20, LU: 20, LV: 21, MC: 27, MD: 24,
    ME: 22, MK: 19, MR: 27, MT: 31, MU: 30, NL: 18, NO: 15, PK: 24, PL: 28, PS: 29, PT: 25, QA: 29, RO: 24, RS: 22, SA: 24, SC: 31,
    SE: 24, SI: 19, SK: 24, SM: 27, TL: 23, TN: 24, TR: 26, UA: 29, VA: 22, VG: 24, XK: 20,
};

export function ibanCheck(iban: string): { ok: boolean; reason: string; formatted: string } {
    const clean = iban.replace(/[\s-]/g, "").toUpperCase();
    const formatted = clean.replace(/(.{4})/g, "$1 ").trim();
    if (!/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(clean)) return { ok: false, reason: "must start with a 2-letter country code and 2 check digits", formatted };
    const country = clean.slice(0, 2);
    const expected = IBAN_LENGTHS[country];
    if (!expected) return { ok: false, reason: `${country} is not a country that uses IBANs`, formatted };
    if (clean.length !== expected) return { ok: false, reason: `${country} IBANs have ${expected} characters, this has ${clean.length}`, formatted };
    const rearranged = clean.slice(4) + clean.slice(0, 4);
    let remainder = 0;
    for (const ch of rearranged) {
        const value = /\d/.test(ch) ? ch : String(ch.charCodeAt(0) - 55);
        for (const d of value) remainder = (remainder * 10 + Number(d)) % 97;
    }
    return remainder === 1 ? { ok: true, reason: `valid ${country} IBAN`, formatted } : { ok: false, reason: "check digits do not match (mod-97 failed)", formatted };
}

export function validateIbans(text: string): string {
    return lines(text)
        .filter((l) => l.trim())
        .map((line) => {
            const r = ibanCheck(line);
            return `${r.ok ? "✓" : "✗"} ${r.formatted}: ${r.reason}`;
        })
        .join("\n");
}
