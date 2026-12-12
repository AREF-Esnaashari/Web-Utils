import { WatermarkPdfPage } from "@/components/tools/watermark-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("watermark-pdf");

export default function Page() {
    return <WatermarkPdfPage />;
}
