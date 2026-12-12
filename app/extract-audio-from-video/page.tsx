import { ExtractAudioFromVideoPage } from "@/components/tools/extract-audio-from-video";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-audio-from-video");

export default function Page() {
    return <ExtractAudioFromVideoPage />;
}
