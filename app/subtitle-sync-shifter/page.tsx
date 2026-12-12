import { SubtitleSyncShifterPage } from "@/components/tools/subtitle-sync-shifter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("subtitle-sync-shifter");

export default function Page() {
    return <SubtitleSyncShifterPage />;
}
