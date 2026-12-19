import { LANG, type Messages } from "@/lib/i18n/lang";
import { localizedToolName } from "@/lib/i18n/tools";

export { localizedToolName } from "@/lib/i18n/tools";

export const LOCALES = [
    { id: "en", label: "English" },
    { id: "es", label: "Español" },
    { id: "pt", label: "Português" },
    { id: "de", label: "Deutsch" },
    { id: "fr", label: "Français" },
    { id: "it", label: "Italiano" },
    { id: "nl", label: "Nederlands" },
    { id: "pl", label: "Polski" },
    { id: "cs", label: "Čeština" },
    { id: "sv", label: "Svenska" },
    { id: "tr", label: "Türkçe" },
    { id: "ru", label: "Русский" },
    { id: "uk", label: "Українська" },
    { id: "hi", label: "हिन्दी" },
    { id: "bn", label: "বাংলা" },
    { id: "ta", label: "தமிழ்" },
    { id: "te", label: "తెలుగు" },
    { id: "mr", label: "मराठी" },
    { id: "gu", label: "ગુજરાતી" },
    { id: "kn", label: "ಕನ್ನಡ" },
    { id: "ml", label: "മലയാളം" },
    { id: "pa", label: "ਪੰਜਾਬੀ" },
    { id: "ar", label: "العربية" },
    { id: "ur", label: "اردو" },
    { id: "fa", label: "فارسی" },
    { id: "he", label: "עברית" },
    { id: "ja", label: "日本語" },
    { id: "zh", label: "中文" },
    { id: "ko", label: "한국어" },
    { id: "vi", label: "Tiếng Việt" },
    { id: "th", label: "ไทย" },
    { id: "id", label: "Bahasa Indonesia" },
    { id: "da", label: "Dansk" },
    { id: "no", label: "Norsk" },
    { id: "fi", label: "Suomi" },
    { id: "ro", label: "Română" },
    { id: "hu", label: "Magyar" },
    { id: "el", label: "Ελληνικά" },
    { id: "ms", label: "Bahasa Melayu" },
    { id: "tl", label: "Filipino" },
    { id: "sw", label: "Kiswahili" },
    { id: "ne", label: "नेपाली" },
] as const;

export type Locale = (typeof LOCALES)[number]["id"];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_STORAGE_KEY = "locale";

export function isLocale(value: string | null | undefined): value is Locale {
    return LOCALES.some((locale) => locale.id === value);
}

export function filterLocales(query: string) {
    const needle = query.trim().toLowerCase();
    if (!needle) return LOCALES;
    return LOCALES.filter(
        (locale) =>
            locale.id.toLowerCase().includes(needle) ||
            locale.label.toLowerCase().includes(needle),
    );
}

const RTL_LOCALES = new Set<Locale>(["ar", "ur", "fa", "he"]);

export function localeDir(id: Locale): "rtl" | "ltr" {
    return RTL_LOCALES.has(id) ? "rtl" : "ltr";
}

export function localeMeta(id: Locale) {
    return LOCALES.find((item) => item.id === id) ?? LOCALES[0];
}

/** UI strings per language, loaded from lang/<locale>.json. */
export const DICTIONARIES = Object.fromEntries(
    LOCALES.map((locale) => [locale.id, LANG[locale.id].messages]),
) as Record<Locale, Messages>;

const en = DICTIONARIES.en;

const GENERIC_CATALOG = / runs in your browser\. Files stay on this device\.$/;

export function localizedToolDescription(locale: Locale, name: string, description: string): string {
    const localizedName = localizedToolName(locale, name);
    if (GENERIC_CATALOG.test(description)) {
        return translate(locale, "catalog.generic", { name: localizedName });
    }
    return description;
}

export type MessageKey = string;

export function translate(locale: Locale, key: string, vars?: Record<string, string>): string {
    const dict = DICTIONARIES[locale] ?? en;
    const value = key.split(".").reduce<unknown>((node, part) => {
        if (typeof node !== "object" || node === null || !(part in node)) return undefined;
        return (node as Record<string, unknown>)[part];
    }, dict);
    if (typeof value !== "string") return key;
    if (!vars) return value;
    return value.replace(/\{(\w+)\}/g, (_, name: string) => vars[name] ?? `{${name}}`);
}

export function dictionaryKeys(locale: Locale = "en"): string[] {
    const walk = (node: unknown, prefix: string): string[] => {
        if (typeof node !== "object" || node === null) return prefix ? [prefix] : [];
        return Object.entries(node as Record<string, unknown>).flatMap(([key, child]) =>
            walk(child, prefix ? `${prefix}.${key}` : key),
        );
    };
    return walk(DICTIONARIES[locale], "");
}
