import { ImageWatermarkPage } from "@/components/tools/image-watermark";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-watermark");

export default function Page() {
    return <ImageWatermarkPage />;
}
