import { OpenGraphImageMakerPage } from "@/components/tools/open-graph-image-maker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("open-graph-image-maker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<OpenGraphImageMakerPage />}>
            <ToolHelp path="/open-graph-image-maker" />
        </ToolPageShell>
    );
}
