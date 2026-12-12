import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

export const metadata: Metadata = {
    title: "Zip Extractor",
    description: "Unpack a zip archive and save each file locally.",
    keywords: ["zip","extractor"],
    alternates: metadataAlternates("/zip-extractor"),
    openGraph: {
        title: "Zip Extractor | Web Utils",
        description: "Unpack a zip archive and save each file locally.",
        url: "https://webutils.site/zip-extractor",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Zip Extractor | Web Utils",
        description: "Unpack a zip archive and save each file locally.",
        url: "https://webutils.site/zip-extractor",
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
