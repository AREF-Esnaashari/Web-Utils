import { SpeedDistanceTimePage } from "@/components/tools/speed-distance-time";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("speed-distance-time");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SpeedDistanceTimePage />}>
            <ToolHelp path="/speed-distance-time" />
        </ToolPageShell>
    );
}
