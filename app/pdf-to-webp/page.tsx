import { PdfToWebpPage } from "@/components/tools/pdf-to-webp";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-webp");

export default function Page() {
    return <PdfToWebpPage />;
}
