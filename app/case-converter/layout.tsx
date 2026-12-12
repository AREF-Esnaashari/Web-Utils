import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

export const metadata: Metadata = {
    title: "Case Converter",
    description: "Convert text between upper, lower, title, camel, snake and kebab case.",
    keywords: ["case","converter"],
    alternates: metadataAlternates("/case-converter"),
    openGraph: {
        title: "Case Converter | Web Utils",
        description: "Convert text between upper, lower, title, camel, snake and kebab case.",
        url: "https://webutils.site/case-converter",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Case Converter | Web Utils",
        description: "Convert text between upper, lower, title, camel, snake and kebab case.",
        url: "https://webutils.site/case-converter",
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
