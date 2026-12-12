import { AudioToOpusPage } from "@/components/tools/audio-to-opus";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-to-opus");

export default function Page() {
    return <AudioToOpusPage />;
}
