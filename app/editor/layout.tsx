import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

export const metadata: Metadata = {
  title: "Code Editor & Formatter",
  description: "Browser-based code editor with syntax highlighting and formatting for JSON, YAML, HTML, JavaScript, TypeScript, SQL, Markdown and more. Runs entirely in your browser.",
  keywords: ["code editor", "online editor", "JSON formatter", "syntax highlighter", "Monaco editor", "browser IDE", "code formatter"],
  openGraph: {
    title: "Code Editor & Formatter | Web Utils",
    description: "Browser-based code editor with syntax highlighting and formatting. Runs entirely in your browser.",
    url: "https://webutils.site/editor",
  },
  twitter: {
    title: "Code Editor & Formatter | Web Utils",
    description: "Browser-based code editor with syntax highlighting and formatting.",
  },
  alternates: metadataAlternates("/editor"),
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Code Editor & Formatter | Web Utils",
    "description": "Browser-based code editor with syntax highlighting and formatting. Runs entirely in your browser.",
    "url": "https://webutils.site/editor",
    "applicationCategory": "DeveloperApplication",
    "operatingSystem": "Any"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
