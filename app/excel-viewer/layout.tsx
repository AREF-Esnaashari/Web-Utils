import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

export const metadata: Metadata = {
    title: "Excel Viewer",
    description: "Open an .xlsx workbook and browse each sheet as a table.",
    keywords: ["excel","viewer"],
    alternates: metadataAlternates("/excel-viewer"),
    openGraph: {
        title: "Excel Viewer | Web Utils",
        description: "Open an .xlsx workbook and browse each sheet as a table.",
        url: "https://webutils.site/excel-viewer",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Excel Viewer | Web Utils",
        description: "Open an .xlsx workbook and browse each sheet as a table.",
        url: "https://webutils.site/excel-viewer",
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
