import { PdfToPptxPage } from "@/components/tools/pdf-to-pptx";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-pptx");

export default function Page() {
    return <PdfToPptxPage />;
}
