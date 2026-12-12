import { CropPdfPage } from "@/components/tools/crop-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("crop-pdf");

export default function Page() {
    return <CropPdfPage />;
}
