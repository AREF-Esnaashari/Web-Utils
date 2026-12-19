import type { ComponentType } from "react";
import type { Locale } from "@/lib/i18n";
import { absoluteUrl, isLocalizedPath, pathForLocale } from "@/lib/i18n/locale-url";
import { pageSeo } from "@/lib/i18n/page-seo";
import { FORMAT_ROUTES, type Format } from "@/lib/constants/formats";
import { FormatToolPage } from "@/components/format-tool/format-tool";

const ROUTE_FORMATS: Record<string, Format> = Object.fromEntries(
    Object.entries(FORMAT_ROUTES).map(([format, route]) => [route, format as Format]),
);

export function LocalizedJsonLd({ path, locale }: { path: string; locale: Locale }) {
    const seo = pageSeo(path, locale);
    const url = absoluteUrl(pathForLocale(locale, path));
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: `${seo.title} | Web Utils`,
        description: seo.description,
        url,
        inLanguage: locale === "zh" ? "zh-Hans" : locale,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    };
    return (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    );
}

export async function renderLocalizedPage(path: string, locale: Locale): Promise<React.ReactNode> {
    const format = ROUTE_FORMATS[path];
    if (format) {
        return <FormatToolPage format={format} heading={pageSeo(path, locale).title} />;
    }

    if (!isLocalizedPath(path)) return null;

    const slug = path.slice(1);
    const { default: Page } = (slug
        ? await import(`@/app/${slug}/page`)
        : await import("@/app/page-client")) as { default: ComponentType };

    return <Page />;
}
