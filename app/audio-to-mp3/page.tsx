import { AudioToMp3Page } from "@/components/tools/audio-to-mp3";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-to-mp3");

export default function Page() {
    return <AudioToMp3Page />;
}
