import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

export const metadata: Metadata = {
    title: "Split PDF",
    description: "Save each page of a PDF as its own file, packed in a zip.",
    keywords: ["split","pdf"],
    alternates: metadataAlternates("/split-pdf"),
    openGraph: {
        title: "Split PDF | Web Utils",
        description: "Save each page of a PDF as its own file, packed in a zip.",
        url: "https://webutils.site/split-pdf",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Split PDF | Web Utils",
        description: "Save each page of a PDF as its own file, packed in a zip.",
        url: "https://webutils.site/split-pdf",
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
