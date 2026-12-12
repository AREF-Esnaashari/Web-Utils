import { VideoToMp3Page } from "@/components/tools/video-to-mp3";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-to-mp3");

export default function Page() {
    return <VideoToMp3Page />;
}
