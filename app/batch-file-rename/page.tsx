import { BatchFileRenamePage } from "@/components/tools/batch-file-rename";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-file-rename");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BatchFileRenamePage />}>
            <ToolHelp path="/batch-file-rename" />
        </ToolPageShell>
    );
}
