import type { Locale } from "@/lib/i18n";
import { LANG } from "@/lib/i18n/lang";

const ACRONYMS = new Set([
    "pdf", "csv", "json", "html", "xml", "svg", "sql", "uuid", "qr", "api", "bmi", "url",
    "css", "jpg", "png", "gif", "mp3", "mp4", "jwt", "yaml", "tsv", "xlsx", "docx", "webp",
    "heic", "ico", "svg", "utf", "http", "rss", "seo", "utm", "vpn", "ssh", "rsa", "otp",
]);

/** A single word, or a whole tool name, from lang/<locale>.json (toolWords, then toolNames). */
function lookup(locale: Locale, key: string): string | undefined {
    const lang = LANG[locale];
    return lang?.toolWords[key] ?? lang?.toolNames[key];
}

function applyCase(source: string, translated: string): string {
    if (ACRONYMS.has(source.toLowerCase())) return source;
    if (!/^[\u0000-\u007F]+$/.test(translated)) return translated;
    if (source === source.toUpperCase() && source.length > 1) return translated.toUpperCase();
    if (source[0] === source[0]?.toUpperCase()) {
        return translated.charAt(0).toUpperCase() + translated.slice(1);
    }
    return translated;
}

export function localizedToolName(locale: Locale, name: string): string {
    if (locale === "en") return name;
    const core = LANG[locale]?.toolNames[name];
    if (core) return core;
    return name
        .split(/(\s+|[&/,-]+)/)
        .map((token) => {
            if (!token || /^(\s+|[&/,-]+)$/.test(token)) return token;
            const key = token.toLowerCase();
            if (ACRONYMS.has(key)) return token;
            const found = lookup(locale, key);
            return found ? applyCase(token, found) : token;
        })
        .join("");
}
