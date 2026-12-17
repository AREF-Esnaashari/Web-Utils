import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import {
    languageAlternates,
    localeStaticParams,
    pathForLocale,
    pathFromSlug,
} from "@/lib/locale-url";
import { isIndexablePath, pageSeo } from "@/lib/page-seo";
import { TOOLS } from "@/lib/constants/tools";
import { toolOgImages } from "@/lib/og-image";
import { LocalizedJsonLd, renderLocalizedPage } from "@/lib/localized-page";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
    return localeStaticParams();
}

type PageParams = { locale: string; slug?: string[] };

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
    const { locale, slug } = await params;
    if (!isLocale(locale) || locale === "en") notFound();
    const path = pathFromSlug(slug);
    const fallbackTitle = path.startsWith("/") ? path.slice(1) : path;
    const indexed = isIndexablePath(path);
    const noindex = path === "/settings" || path === "/documentation" || path === "/ide";
    if (!indexed && !noindex) notFound();
    const seo = indexed ? pageSeo(path, locale) : { title: fallbackTitle, description: "" };
    const canonical = pathForLocale(locale, path);
    // Translated tool pages share the English tool's image; other pages keep the site-wide image.
    const images = TOOLS.some((tool) => tool.href === path) ? toolOgImages(path, seo.title) : undefined;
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
    const page = renderLocalizedPage(path, locale);
    if (!page) notFound();
    return (
        <>
            {isIndexablePath(path) ? <LocalizedJsonLd path={path} locale={locale} /> : null}
            {page}
        </>
    );
}
