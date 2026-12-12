import { PdfLinkExtractorPage } from "@/components/tools/pdf-link-extractor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-link-extractor");

export default function Page() {
    return <PdfLinkExtractorPage />;
}
