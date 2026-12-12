import { ImageViewerPage } from "@/components/tools/image-viewer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-viewer");

export default function Page() {
    return <ImageViewerPage />;
}
