import { SubtitleSyncShifterPage } from "@/components/tools/subtitle-sync-shifter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("subtitle-sync-shifter");

export default function Page() {
    return <ToolPageShell toolSlot={<SubtitleSyncShifterPage />} />;
}
