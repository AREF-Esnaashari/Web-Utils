import { AudioVolumePage } from "@/components/tools/audio-volume";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-volume");

export default function Page() {
    return <AudioVolumePage />;
}
