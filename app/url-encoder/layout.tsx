import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

export const metadata: Metadata = {
    title: "URL Encoder",
    description: "Encode or decode URL components without sending them anywhere.",
    keywords: ["url","encoder"],
    alternates: metadataAlternates("/url-encoder"),
    openGraph: {
        title: "URL Encoder | Web Utils",
        description: "Encode or decode URL components without sending them anywhere.",
        url: "https://webutils.site/url-encoder",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "URL Encoder | Web Utils",
        description: "Encode or decode URL components without sending them anywhere.",
        url: "https://webutils.site/url-encoder",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any",
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            {children}
        </>
    );
}
