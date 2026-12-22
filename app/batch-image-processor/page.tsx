import { BatchImageProcessorPage } from "@/components/tools/batch-image-processor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-image-processor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BatchImageProcessorPage />}>
            <ToolHelp path="/batch-image-processor" />
        </ToolPageShell>
    );
}
