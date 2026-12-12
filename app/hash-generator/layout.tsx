import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

export const metadata: Metadata = {
    title: "Hash Generator",
    description: "Hash text with SHA-1, SHA-256, SHA-384 or SHA-512 locally.",
    keywords: ["hash","generator"],
    alternates: metadataAlternates("/hash-generator"),
    openGraph: {
        title: "Hash Generator | Web Utils",
        description: "Hash text with SHA-1, SHA-256, SHA-384 or SHA-512 locally.",
        url: "https://webutils.site/hash-generator",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Hash Generator | Web Utils",
        description: "Hash text with SHA-1, SHA-256, SHA-384 or SHA-512 locally.",
        url: "https://webutils.site/hash-generator",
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
