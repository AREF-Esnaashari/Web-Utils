import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

const DESCRIPTION = "Draw system design and software architecture diagrams: drag load balancers, services, databases, caches, queues and CDNs onto a canvas, connect them, start from templates, and export SVG or JSON. Runs in your browser.";

export const metadata: Metadata = {
  title: "System Design Diagram Tool – Architecture Diagram Maker",
  description: DESCRIPTION,
  keywords: ["system design diagram", "architecture diagram tool", "system design tool online", "software architecture diagram", "cloud architecture diagram", "system design interview", "draw system design"],
  openGraph: {
    title: "System Design Diagram Tool | Web Utils",
    description: DESCRIPTION,
    url: "https://webutils.site/system-design",
  },
  alternates: metadataAlternates("/system-design")
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "System Design Diagram Tool | Web Utils",
    "description": DESCRIPTION,
    "url": "https://webutils.site/system-design",
    "applicationCategory": "DeveloperApplication",
    "operatingSystem": "Any",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
    "featureList": [
      "22 system components: clients, DNS, CDN, load balancer, API gateway, services, workers, databases, caches, queues, streams and more",
      "Drag-and-drop canvas with labelled and asynchronous (dashed) connections",
      "Templates: three-tier web app, URL shortener, chat, media upload pipeline",
      "Autosave in the browser, JSON save and open",
      "SVG export in light or dark theme"
    ]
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
