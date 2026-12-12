import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

const DESCRIPTION = "Check if an image carries AI-generation metadata: C2PA Content Credentials, the IPTC digital source type, Stable Diffusion, ComfyUI and other generator parameters, and EXIF generator names. Runs in your browser; nothing is uploaded.";

export const metadata: Metadata = {
  title: "AI Image Checker – Content Credentials & AI Metadata Viewer",
  description: DESCRIPTION,
  keywords: ["ai image checker", "is this image ai generated", "c2pa viewer", "content credentials checker", "ai metadata viewer", "stable diffusion png info", "digital source type", "ai image detector metadata"],
  openGraph: {
    title: "AI Image Checker | Web Utils",
    description: DESCRIPTION,
    url: "https://webutils.site/ai-image-checker",
  },
  alternates: metadataAlternates("/ai-image-checker")
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "AI Image Checker | Web Utils",
    "description": DESCRIPTION,
    "url": "https://webutils.site/ai-image-checker",
    "applicationCategory": "MultimediaApplication",
    "operatingSystem": "Any",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
    "featureList": [
      "Detects C2PA Content Credentials manifests in JPEG, PNG and WebP",
      "Reads the IPTC DigitalSourceType (trainedAlgorithmicMedia and related values)",
      "Finds Stable Diffusion, ComfyUI, InvokeAI and NovelAI generation parameters",
      "Names known AI generators found in XMP and EXIF",
      "Shows the raw XMP and PNG text metadata",
      "Runs entirely client-side"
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
