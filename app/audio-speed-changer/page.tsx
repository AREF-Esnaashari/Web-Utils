import { AudioSpeedChangerPage } from "@/components/tools/audio-speed-changer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-speed-changer");

export default function Page() {
    return <AudioSpeedChangerPage />;
}
