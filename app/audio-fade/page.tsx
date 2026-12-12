import { AudioFadePage } from "@/components/tools/audio-fade";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-fade");

export default function Page() {
    return <AudioFadePage />;
}
