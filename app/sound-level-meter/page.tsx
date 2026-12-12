import { SoundLevelMeterPage } from "@/components/tools/sound-level-meter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sound-level-meter");

export default function Page() {
    return <SoundLevelMeterPage />;
}
