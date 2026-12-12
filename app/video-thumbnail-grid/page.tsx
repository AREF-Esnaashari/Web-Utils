import { VideoThumbnailGridPage } from "@/components/tools/video-thumbnail-grid";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-thumbnail-grid");

export default function Page() {
    return <VideoThumbnailGridPage />;
}
