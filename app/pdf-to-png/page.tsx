import { PdfToPngPage } from "@/components/tools/pdf-to-png";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-png");

export default function Page() {
    return <PdfToPngPage />;
}
