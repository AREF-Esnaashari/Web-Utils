import type { Metadata } from "next";
import { ViewerContainer } from "@/components/format-tool/viewer-container";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { DEFAULT_CONTENT } from "@/lib/default-content";
import { labelForFormat, seoForFormat } from "@/lib/format-labels";
import { routeForFormat } from "@/lib/constants/formats";
import { metadataAlternates } from "@/lib/i18n/locale-url";
import type { Format } from "@/lib/constants/formats";

// Shared page, layout and metadata for the per-format tools
// (/json-formatter, /html-preview, …). Each route folder is a two-line file
// that picks its format, so every format keeps its own crawlable URL.

export function formatMetadata(format: Format): Metadata {
    const label = labelForFormat(format);
    const { title, description } = seoForFormat(format);
    const path = routeForFormat(format);
    return {
        title,
        description,
        keywords: [`${label} viewer`, `${label} formatter`, `${label} preview`, `${label} online`, "online viewer", "syntax highlighting"],
        openGraph: { title: `${title} | Web Utils`, description, url: `https://webutils.site${path}` },
        alternates: metadataAlternates(path),
    };
}

export function FormatToolLayout({ format, children }: { format: Format; children: React.ReactNode }) {
    const label = labelForFormat(format);
    const { title, description } = seoForFormat(format);
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: `${title} | Web Utils`,
        description,
        url: `https://webutils.site${routeForFormat(format)}`,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        isAccessibleForFree: true,
        featureList: [
            `Format and preview ${label} in this browser`,
            "Syntax highlighting",
            "Nothing is uploaded",
            "Free, no signup",
            "Runs entirely client-side",
        ],
    };
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            {children}
        </>
    );
}

export function FormatToolPage({ format, heading }: { format: Format; heading?: string }) {
    const content = (DEFAULT_CONTENT as Record<string, string>)[format] || "";
    return (
        <ToolPageShell
            toolSlot={
                <div className="flex h-full w-full overflow-hidden">
                    <h1 className="sr-only">{heading ?? seoForFormat(format).title}</h1>
                    <main className="relative flex-1 overflow-auto bg-zinc-50/50 dark:bg-zinc-950/50">
                        <ViewerContainer initialContent={content} initialFormat={format} />
                    </main>
                </div>
            }
        >
            <ToolHelp path={routeForFormat(format)} />
        </ToolPageShell>
    );
}
