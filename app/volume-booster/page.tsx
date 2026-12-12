import { VolumeBoosterPage } from "@/components/tools/volume-booster";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("volume-booster");

export default function Page() {
    return <VolumeBoosterPage />;
}
