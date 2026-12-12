import { AudioTempoChangerPage } from "@/components/tools/audio-tempo-changer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-tempo-changer");

export default function Page() {
    return <AudioTempoChangerPage />;
}
