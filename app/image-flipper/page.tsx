import { ImageFlipperPage } from "@/components/tools/image-flipper";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-flipper");

export default function Page() {
    return <ImageFlipperPage />;
}
