import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

export const metadata: Metadata = {
    title: "Word Counter",
    description: "Count words, characters, lines and reading time locally.",
    keywords: ["word","counter"],
    alternates: metadataAlternates("/word-counter"),
    openGraph: {
        title: "Word Counter | Web Utils",
        description: "Count words, characters, lines and reading time locally.",
        url: "https://webutils.site/word-counter",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Word Counter | Web Utils",
        description: "Count words, characters, lines and reading time locally.",
        url: "https://webutils.site/word-counter",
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
