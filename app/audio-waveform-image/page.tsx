import { AudioWaveformImagePage } from "@/components/tools/audio-waveform-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-waveform-image");

export default function Page() {
    return <AudioWaveformImagePage />;
}
