import { AudioMixerPage } from "@/components/tools/audio-mixer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-mixer");

export default function Page() {
    return <AudioMixerPage />;
}
