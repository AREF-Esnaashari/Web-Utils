import { AudioSpectrogramPage } from "@/components/tools/audio-spectrogram";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-spectrogram");

export default function Page() {
    return <AudioSpectrogramPage />;
}
