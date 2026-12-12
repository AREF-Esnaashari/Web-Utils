import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

const DESCRIPTION = "Generate a key pair, digitally sign text or files, and verify signatures with ECDSA, Ed25519 or RSA-PSS. Uses the browser's Web Crypto API; keys and files never leave your device.";

export const metadata: Metadata = {
  title: "Digital Signature – Sign & Verify Files Online",
  description: DESCRIPTION,
  keywords: ["digital signature online", "sign file online", "verify signature", "ecdsa sign verify", "ed25519 online", "rsa-pss signature", "generate key pair", "pem public key", "web crypto"],
  openGraph: {
    title: "Digital Signature – Sign & Verify Files Online | Web Utils",
    description: DESCRIPTION,
    url: "https://webutils.site/signature",
  },
  alternates: metadataAlternates("/signature")
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Digital Signature | Web Utils",
    "description": DESCRIPTION,
    "url": "https://webutils.site/signature",
    "applicationCategory": "SecurityApplication",
    "operatingSystem": "Any",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
    "featureList": [
      "ECDSA P-256, ECDSA P-384, Ed25519 and RSA-PSS key pairs",
      "Sign text or any file",
      "Verify a signature against a public key",
      "PEM key import and export with SHA-256 fingerprint",
      "Runs entirely client-side with Web Crypto"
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
