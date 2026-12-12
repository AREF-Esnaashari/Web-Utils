import { ImageOverlayPage } from "@/components/tools/image-overlay";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-overlay");

export default function Page() {
    return <ImageOverlayPage />;
}
