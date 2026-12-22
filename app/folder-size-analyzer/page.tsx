import { FolderSizeAnalyzerPage } from "@/components/tools/folder-size-analyzer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("folder-size-analyzer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FolderSizeAnalyzerPage />}>
            <ToolHelp path="/folder-size-analyzer" />
        </ToolPageShell>
    );
}
