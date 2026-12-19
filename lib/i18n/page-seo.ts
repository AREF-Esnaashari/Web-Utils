import { LOCALES, type Locale } from "@/lib/i18n";
import { LANG } from "@/lib/i18n/lang";
import { INDEXABLE_PATHS, type IndexablePath } from "@/lib/i18n/locale-url";

export type PageSeo = { title: string; description: string };

export function isIndexablePath(path: string): path is IndexablePath {
    return (INDEXABLE_PATHS as readonly string[]).includes(path);
}

/**
 * Title and description for a page in a language, from lang/<locale>.json
 * ("pages"). Languages without their own entry use English; paths that are
 * not indexed use the homepage's.
 */
export function pageSeo(path: string, locale: Locale): PageSeo {
    const canonical = isIndexablePath(path) ? path : "/";
    return LANG[locale]?.pages[canonical] ?? LANG.en.pages[canonical];
}

export function everyPathHasEveryLocale(): boolean {
    return INDEXABLE_PATHS.every((path) => LOCALES.every((locale) => Boolean(pageSeo(path, locale.id)?.title)));
}
