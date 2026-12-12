import { PdfWordCounterPage } from "@/components/tools/pdf-word-counter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-word-counter");

export default function Page() {
    return <PdfWordCounterPage />;
}
