import { BusinessModelCanvasPage } from "@/components/tools/business-model-canvas";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("business-model-canvas");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BusinessModelCanvasPage />}>
            <ToolHelp path="/business-model-canvas" />
        </ToolPageShell>
    );
}
