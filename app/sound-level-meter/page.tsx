import { SoundLevelMeterPage } from "@/components/tools/sound-level-meter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sound-level-meter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SoundLevelMeterPage />}>
            <ToolHelp path="/sound-level-meter" />
        </ToolPageShell>
    );
}
