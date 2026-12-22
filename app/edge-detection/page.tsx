import { EdgeDetectionPage } from "@/components/tools/edge-detection";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("edge-detection");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<EdgeDetectionPage />}>
            <ToolHelp path="/edge-detection" />
        </ToolPageShell>
    );
}
