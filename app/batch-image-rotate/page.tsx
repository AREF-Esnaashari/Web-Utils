import { BatchImageRotatePage } from "@/components/tools/batch-image-rotate";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-image-rotate");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BatchImageRotatePage />}>
            <ToolHelp path="/batch-image-rotate" />
        </ToolPageShell>
    );
}
