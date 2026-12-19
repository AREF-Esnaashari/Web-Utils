import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import {
    englishFallbackPath,
    languageAlternates,
    localeStaticParams,
    pathForLocale,
    pathFromSlug,
} from "@/lib/i18n/locale-url";
import { isIndexablePath, pageSeo } from "@/lib/i18n/page-seo";
import { toolOgImages } from "@/lib/og/og-image";
import { LocalizedJsonLd, renderLocalizedPage } from "./localized-page";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
    return localeStaticParams();
}

type PageParams = { locale: string; slug?: string[] };

/** /fr/base64 and the like: the tool exists only in English, so go there (dev only; see localeStaticParams). */
function redirectEnglishOnlyTool(locale: string, path: string) {
    const fallback = englishFallbackPath(`/${locale}${path}`);
    if (fallback) redirect(fallback);
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
    const { locale, slug } = await params;
    if (!isLocale(locale) || locale === "en") notFound();
    const path = pathFromSlug(slug);
    redirectEnglishOnlyTool(locale, path);
    const fallbackTitle = path.startsWith("/") ? path.slice(1) : path;
    const indexed = isIndexablePath(path);
    const noindex = path === "/settings" || path === "/documentation" || path === "/ide";
    if (!indexed && !noindex) notFound();
    const seo = indexed ? pageSeo(path, locale) : { title: fallbackTitle, description: "" };
    const canonical = pathForLocale(locale, path);
    // Translated tool pages share the English tool's image; other pages keep the site-wide image.
    const images = toolOgImages(path, seo.title);
    return {
        title: seo.title,
        description: seo.description || undefined,
        robots: noindex ? { index: false, follow: true } : undefined,
        alternates: {
            canonical,
            languages: indexed ? languageAlternates(path) : undefined,
        },
        openGraph: seo.description
            ? {
                  title: `${seo.title} | Web Utils`,
                  description: seo.description,
                  url: `https://webutils.site${canonical}`,
                  images,
              }
            : undefined,
    };
}

export default async function LocalePage({ params }: { params: Promise<PageParams> }) {
    const { locale, slug } = await params;
    if (!isLocale(locale) || locale === "en") notFound();
    const path = pathFromSlug(slug);
    redirectEnglishOnlyTool(locale, path);
    const page = await renderLocalizedPage(path, locale);
    if (!page) notFound();
    return (
        <>
            {isIndexablePath(path) ? <LocalizedJsonLd path={path} locale={locale} /> : null}
            {page}
        </>
    );
}
