import { VideoLooperPage } from "@/components/tools/video-looper";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-looper");

export default function Page() {
    return <VideoLooperPage />;
}
