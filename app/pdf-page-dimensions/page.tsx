import { PdfPageDimensionsPage } from "@/components/tools/pdf-page-dimensions";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-page-dimensions");

export default function Page() {
    return <PdfPageDimensionsPage />;
}
