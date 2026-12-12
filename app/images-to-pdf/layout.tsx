import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

export const metadata: Metadata = {
    title: "Images to PDF",
    description: "Turn JPG and PNG images into a PDF in this browser.",
    keywords: ["images","to","pdf"],
    alternates: metadataAlternates("/images-to-pdf"),
    openGraph: {
        title: "Images to PDF | Web Utils",
        description: "Turn JPG and PNG images into a PDF in this browser.",
        url: "https://webutils.site/images-to-pdf",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Images to PDF | Web Utils",
        description: "Turn JPG and PNG images into a PDF in this browser.",
        url: "https://webutils.site/images-to-pdf",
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
