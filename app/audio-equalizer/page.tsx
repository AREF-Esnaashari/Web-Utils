import { AudioEqualizerPage } from "@/components/tools/audio-equalizer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-equalizer");

export default function Page() {
    return <AudioEqualizerPage />;
}
