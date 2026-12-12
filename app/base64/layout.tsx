import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

export const metadata: Metadata = {
    title: "Base64 Encoder",
    description: "Encode and decode UTF-8 text as base64 in your browser.",
    keywords: ["base64"],
    alternates: metadataAlternates("/base64"),
    openGraph: {
        title: "Base64 Encoder | Web Utils",
        description: "Encode and decode UTF-8 text as base64 in your browser.",
        url: "https://webutils.site/base64",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Base64 Encoder | Web Utils",
        description: "Encode and decode UTF-8 text as base64 in your browser.",
        url: "https://webutils.site/base64",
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
