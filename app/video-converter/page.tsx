import { VideoConverterPage } from "@/components/tools/video-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-converter");

export default function Page() {
    return <VideoConverterPage />;
}
