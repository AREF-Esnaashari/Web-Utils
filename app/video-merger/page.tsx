import { VideoMergerPage } from "@/components/tools/video-merger";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-merger");

export default function Page() {
    return <VideoMergerPage />;
}
