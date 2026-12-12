import { ExtractPdfImagesPage } from "@/components/tools/extract-pdf-images";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-pdf-images");

export default function Page() {
    return <ExtractPdfImagesPage />;
}
