import { ImageMetadataViewerPage } from "@/components/tools/image-metadata-viewer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-metadata-viewer");

export default function Page() {
    return <ImageMetadataViewerPage />;
}
