import { BatchImageResizerPage } from "@/components/tools/batch-image-resizer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-image-resizer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BatchImageResizerPage />}>
            <ToolHelp path="/batch-image-resizer" />
        </ToolPageShell>
    );
}
