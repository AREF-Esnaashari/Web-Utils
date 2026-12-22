import { NightcoreMakerPage } from "@/components/tools/nightcore-maker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("nightcore-maker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<NightcoreMakerPage />}>
            <ToolHelp path="/nightcore-maker" />
        </ToolPageShell>
    );
}
