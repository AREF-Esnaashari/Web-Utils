import { BatchCropToRatioPage } from "@/components/tools/batch-crop-to-ratio";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-crop-to-ratio");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BatchCropToRatioPage />}>
            <ToolHelp path="/batch-crop-to-ratio" />
        </ToolPageShell>
    );
}
