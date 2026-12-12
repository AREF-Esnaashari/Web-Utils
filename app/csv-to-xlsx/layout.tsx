import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

export const metadata: Metadata = {
    title: "CSV to Excel",
    description: "Turn a CSV file into an .xlsx workbook in your browser.",
    keywords: ["csv","to","xlsx"],
    alternates: metadataAlternates("/csv-to-xlsx"),
    openGraph: {
        title: "CSV to Excel | Web Utils",
        description: "Turn a CSV file into an .xlsx workbook in your browser.",
        url: "https://webutils.site/csv-to-xlsx",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "CSV to Excel | Web Utils",
        description: "Turn a CSV file into an .xlsx workbook in your browser.",
        url: "https://webutils.site/csv-to-xlsx",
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
