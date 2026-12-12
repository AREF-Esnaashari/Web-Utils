import { RasterizePdfPage } from "@/components/tools/rasterize-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rasterize-pdf");

export default function Page() {
    return <RasterizePdfPage />;
}
