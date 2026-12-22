import { VolumeBoosterPage } from "@/components/tools/volume-booster";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("volume-booster");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VolumeBoosterPage />}>
            <ToolHelp path="/volume-booster" />
        </ToolPageShell>
    );
}
