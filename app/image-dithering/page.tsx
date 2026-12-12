import { ImageDitheringPage } from "@/components/tools/image-dithering";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-dithering");

export default function Page() {
    return <ImageDitheringPage />;
}
