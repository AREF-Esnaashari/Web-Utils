import { AudioToWavPage } from "@/components/tools/audio-to-wav";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-to-wav");

export default function Page() {
    return <AudioToWavPage />;
}
