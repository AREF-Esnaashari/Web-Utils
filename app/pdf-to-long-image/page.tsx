import { PdfToLongImagePage } from "@/components/tools/pdf-to-long-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-long-image");

export default function Page() {
    return <PdfToLongImagePage />;
}
