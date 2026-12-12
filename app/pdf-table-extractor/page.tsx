import { PdfTableExtractorPage } from "@/components/tools/pdf-table-extractor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-table-extractor");

export default function Page() {
    return <PdfTableExtractorPage />;
}
