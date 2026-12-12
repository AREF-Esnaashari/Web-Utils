import React from "react";
import { catalogEntry } from "@/lib/catalog";

const APP_CATEGORY: Record<string, string> = {
    images: "MultimediaApplication",
    audio: "MultimediaApplication",
    developer: "DeveloperApplication",
    data: "DeveloperApplication",
};

export function CatalogToolLayout({
    slug,
    children,
}: {
    slug: string;
    children: React.ReactNode;
}) {
    const entry = catalogEntry(slug);
    const name = entry?.name ?? slug;
    const description = entry?.description ?? `${name} — runs locally in your browser.`;
    const url = `https://webutils.site/${slug}`;
    const applicationCategory = (entry && APP_CATEGORY[entry.category]) ?? "UtilitiesApplication";

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "SoftwareApplication",
                "@id": `${url}#app`,
                name: `${name} | Web Utils`,
                description,
                url,
                applicationCategory,
                operatingSystem: "Any",
                browserRequirements: "Requires JavaScript. Runs locally in any modern browser.",
                isAccessibleForFree: true,
                offers: {
                    "@type": "Offer",
                    price: "0",
                    priceCurrency: "USD",
                },
                publisher: {
                    "@type": "Organization",
                    name: "Web Utils",
                    url: "https://webutils.site",
                },
                featureList: [
                    `${name} runs entirely in your browser`,
                    "Files and inputs never leave your device",
                    "No account, signup, or installation required",
                    "Works offline once loaded",
                    "Free, no watermarks or usage limits",
                ],
            },
            {
                "@type": "BreadcrumbList",
                "@id": `${url}#breadcrumb`,
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        name: "Web Utils",
                        item: "https://webutils.site",
                    },
                    {
                        "@type": "ListItem",
                        position: 2,
                        name,
                        item: url,
                    },
                ],
            },
            {
                "@type": "FAQPage",
                "@id": `${url}#faq`,
                mainEntity: [
                    {
                        "@type": "Question",
                        name: `Is ${name} free to use?`,
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: `Yes. ${name} on Web Utils is completely free with no signup, watermarks, or usage limits.`,
                        },
                    },
                    {
                        "@type": "Question",
                        name: `Are my files uploaded when using ${name}?`,
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: `No. ${name} processes everything locally inside your browser tab. Your files and data never leave your device.`,
                        },
                    },
                    {
                        "@type": "Question",
                        name: `Do I need to install software to use ${name}?`,
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: `No installation is needed. ${name} works directly in any modern desktop or mobile browser.`,
                        },
                    },
                ],
            },
        ],
    };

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
