import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

const DESCRIPTION = "Send GET, POST, PUT, PATCH and DELETE requests from your browser, set query params, headers and a JSON or form body, inspect the status, timing, headers and response, and copy the request as cURL.";

export const metadata: Metadata = {
  title: "API Client – Online HTTP Request Tester",
  description: DESCRIPTION,
  keywords: ["api client", "online api tester", "http request tester", "rest client online", "test api online", "send post request online", "curl generator", "api request tool"],
  openGraph: {
    title: "API Client – Online HTTP Request Tester | Web Utils",
    description: DESCRIPTION,
    url: "https://webutils.site/api-client",
  },
  alternates: metadataAlternates("/api-client")
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "API Client | Web Utils",
    "description": DESCRIPTION,
    "url": "https://webutils.site/api-client",
    "applicationCategory": "DeveloperApplication",
    "operatingSystem": "Any",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
    "featureList": [
      "GET, POST, PUT, PATCH, DELETE, HEAD and OPTIONS requests",
      "Query parameter and header editors",
      "JSON, plain-text and form-encoded request bodies",
      "Response status, timing, size, headers and pretty-printed JSON",
      "Copy any request as a cURL command",
      "Request history stored only in your browser"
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
