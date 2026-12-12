import { VideoFrameExtractorPage } from "@/components/tools/video-frame-extractor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-frame-extractor");

export default function Page() {
    return <VideoFrameExtractorPage />;
}
