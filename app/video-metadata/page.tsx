import { VideoMetadataPage } from "@/components/tools/video-metadata";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-metadata");

export default function Page() {
    return <VideoMetadataPage />;
}
