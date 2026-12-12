import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

export const metadata: Metadata = {
    title: "Excel to CSV",
    description: "Export every sheet of an Excel workbook as CSV, locally.",
    keywords: ["xlsx","to","csv"],
    alternates: metadataAlternates("/xlsx-to-csv"),
    openGraph: {
        title: "Excel to CSV | Web Utils",
        description: "Export every sheet of an Excel workbook as CSV, locally.",
        url: "https://webutils.site/xlsx-to-csv",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Excel to CSV | Web Utils",
        description: "Export every sheet of an Excel workbook as CSV, locally.",
        url: "https://webutils.site/xlsx-to-csv",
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
