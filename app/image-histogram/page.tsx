import { ImageHistogramPage } from "@/components/tools/image-histogram";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-histogram");

export default function Page() {
    return <ImageHistogramPage />;
}
