import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

export const metadata: Metadata = {
    title: "Excel to PDF",
    description: "Print a CSV or Excel sheet as a PDF table. Nothing is uploaded.",
    keywords: ["excel","to","pdf"],
    alternates: metadataAlternates("/excel-to-pdf"),
    openGraph: {
        title: "Excel to PDF | Web Utils",
        description: "Print a CSV or Excel sheet as a PDF table. Nothing is uploaded.",
        url: "https://webutils.site/excel-to-pdf",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Excel to PDF | Web Utils",
        description: "Print a CSV or Excel sheet as a PDF table. Nothing is uploaded.",
        url: "https://webutils.site/excel-to-pdf",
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
