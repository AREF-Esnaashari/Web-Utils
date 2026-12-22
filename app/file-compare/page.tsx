import { FileComparePage } from "@/components/tools/file-compare";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("file-compare");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FileComparePage />}>
            <ToolHelp path="/file-compare" />
        </ToolPageShell>
    );
}
