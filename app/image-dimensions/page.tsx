import { ImageDimensionsPage } from "@/components/tools/image-dimensions";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-dimensions");

export default function Page() {
    return <ImageDimensionsPage />;
}
