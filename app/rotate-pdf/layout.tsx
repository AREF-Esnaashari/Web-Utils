import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

export const metadata: Metadata = {
    title: "Rotate PDF",
    description: "Rotate every page of a PDF by 90, 180 or 270 degrees locally.",
    keywords: ["rotate","pdf"],
    alternates: metadataAlternates("/rotate-pdf"),
    openGraph: {
        title: "Rotate PDF | Web Utils",
        description: "Rotate every page of a PDF by 90, 180 or 270 degrees locally.",
        url: "https://webutils.site/rotate-pdf",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Rotate PDF | Web Utils",
        description: "Rotate every page of a PDF by 90, 180 or 270 degrees locally.",
        url: "https://webutils.site/rotate-pdf",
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
