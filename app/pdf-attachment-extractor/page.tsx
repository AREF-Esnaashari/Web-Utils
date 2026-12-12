import { PdfAttachmentExtractorPage } from "@/components/tools/pdf-attachment-extractor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-attachment-extractor");

export default function Page() {
    return <PdfAttachmentExtractorPage />;
}
