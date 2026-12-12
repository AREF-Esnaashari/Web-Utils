import { PdfToTextPage } from "@/components/tools/pdf-to-text";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-text");

export default function Page() {
    return <PdfToTextPage />;
}
