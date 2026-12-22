import { ColorBlindnessSimulatorPage } from "@/components/tools/color-blindness-simulator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("color-blindness-simulator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ColorBlindnessSimulatorPage />}>
            <ToolHelp path="/color-blindness-simulator" />
        </ToolPageShell>
    );
}
