import { PolaroidFrameMakerPage } from "@/components/tools/polaroid-frame-maker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("polaroid-frame-maker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PolaroidFrameMakerPage />}>
            <ToolHelp path="/polaroid-frame-maker" />
        </ToolPageShell>
    );
}
