import { PdfPageCounterPage } from "@/components/tools/pdf-page-counter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-page-counter");

export default function Page() {
    return <PdfPageCounterPage />;
}
