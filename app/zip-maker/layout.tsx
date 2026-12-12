import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

export const metadata: Metadata = {
    title: "Zip Maker",
    description: "Pack files into a zip archive on this device.",
    keywords: ["zip","maker"],
    alternates: metadataAlternates("/zip-maker"),
    openGraph: {
        title: "Zip Maker | Web Utils",
        description: "Pack files into a zip archive on this device.",
        url: "https://webutils.site/zip-maker",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Zip Maker | Web Utils",
        description: "Pack files into a zip archive on this device.",
        url: "https://webutils.site/zip-maker",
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
