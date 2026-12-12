import { OcrPdfPage } from "@/components/tools/ocr-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ocr-pdf");

export default function Page() {
    return <OcrPdfPage />;
}
