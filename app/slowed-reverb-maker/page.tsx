import { SlowedReverbMakerPage } from "@/components/tools/slowed-reverb-maker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("slowed-reverb-maker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SlowedReverbMakerPage />}>
            <ToolHelp path="/slowed-reverb-maker" />
        </ToolPageShell>
    );
}
