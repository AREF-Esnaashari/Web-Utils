import { PdfToEpubPage } from "@/components/tools/pdf-to-epub";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-epub");

export default function Page() {
    return <PdfToEpubPage />;
}
