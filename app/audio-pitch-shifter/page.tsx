import { AudioPitchShifterPage } from "@/components/tools/audio-pitch-shifter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-pitch-shifter");

export default function Page() {
    return <AudioPitchShifterPage />;
}
