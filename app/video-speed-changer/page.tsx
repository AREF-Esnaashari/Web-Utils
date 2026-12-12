import { VideoSpeedChangerPage } from "@/components/tools/video-speed-changer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-speed-changer");

export default function Page() {
    return <VideoSpeedChangerPage />;
}
