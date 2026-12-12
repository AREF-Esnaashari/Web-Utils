import { VideoVolumeBoosterPage } from "@/components/tools/video-volume-booster";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-volume-booster");

export default function Page() {
    return <VideoVolumeBoosterPage />;
}
