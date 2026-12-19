import type { ReactNode } from "react";
import type { Metadata } from "next";
import { isThinCatalogPath, robotsForPath } from "@/lib/catalog";
import { metadataAlternates } from "@/lib/i18n/locale-url";
import { toolOgImages } from "@/lib/og/og-image";

export type ToolSeoSpec = {
    path: `/${string}`;
    title: string;
    description: string;
    keywords: string[];
    applicationCategory: string;
    featureList: string[];
};

export function toolMetadata(spec: ToolSeoSpec): Metadata {
    const url = `https://webutils.site${spec.path}`;
    const images = toolOgImages(spec.path, spec.title);
    return {
        title: spec.title,
        description: spec.description,
        keywords: spec.keywords,
        openGraph: {
            title: `${spec.title} | Web Utils`,
            description: spec.description,
            url,
            images,
        },
        twitter: {
            card: "summary_large_image",
            title: `${spec.title} | Web Utils`,
            description: spec.description,
            images,
        },
        alternates: metadataAlternates(spec.path),
        robots: robotsForPath(spec.path),
    };
}

export function softwareApplicationJsonLd(spec: ToolSeoSpec) {
    return {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: `${spec.title.replace(/\s+[–—-]\s+.*$/, "")} | Web Utils`,
        description: spec.description,
        url: `https://webutils.site${spec.path}`,
        applicationCategory: spec.applicationCategory,
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        isAccessibleForFree: true,
        featureList: spec.featureList,
    };
}

export function ToolSeoLayout({
    spec,
    children,
}: {
    spec: ToolSeoSpec;
    children: ReactNode;
}) {
    if (isThinCatalogPath(spec.path)) {
        return <>{children}</>;
    }
    const jsonLd = softwareApplicationJsonLd(spec);
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            {children}
        </>
    );
}
