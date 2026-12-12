import { VideoToGifPage } from "@/components/tools/video-to-gif";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-to-gif");

export default function Page() {
    return <VideoToGifPage />;
}
