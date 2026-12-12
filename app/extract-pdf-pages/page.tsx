import { ExtractPdfPagesPage } from "@/components/tools/extract-pdf-pages";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-pdf-pages");

export default function Page() {
    return <ExtractPdfPagesPage />;
}
