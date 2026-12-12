import { PdfToImagesPage } from "@/components/tools/pdf-to-images";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-images");

export default function Page() {
    return <PdfToImagesPage />;
}
