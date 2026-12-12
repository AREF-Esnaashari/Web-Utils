import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

export const metadata: Metadata = {
    title: "Merge PDF",
    description: "Combine PDF files in your browser. Nothing is uploaded.",
    keywords: ["merge","pdf"],
    alternates: metadataAlternates("/merge-pdf"),
    openGraph: {
        title: "Merge PDF | Web Utils",
        description: "Combine PDF files in your browser. Nothing is uploaded.",
        url: "https://webutils.site/merge-pdf",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Merge PDF | Web Utils",
        description: "Combine PDF files in your browser. Nothing is uploaded.",
        url: "https://webutils.site/merge-pdf",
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
