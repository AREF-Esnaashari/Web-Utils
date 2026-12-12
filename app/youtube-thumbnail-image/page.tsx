import { YoutubeThumbnailImagePage } from "@/components/tools/youtube-thumbnail-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("youtube-thumbnail-image");

export default function Page() {
    return <YoutubeThumbnailImagePage />;
}
