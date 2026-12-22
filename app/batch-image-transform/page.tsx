import { BatchImageTransformPage } from "@/components/tools/batch-image-transform";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-image-transform");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BatchImageTransformPage />}>
            <ToolHelp path="/batch-image-transform" />
        </ToolPageShell>
    );
}
