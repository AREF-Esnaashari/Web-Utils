import { FolderTreeGeneratorPage } from "@/components/tools/folder-tree-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("folder-tree-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FolderTreeGeneratorPage />}>
            <ToolHelp path="/folder-tree-generator" />
        </ToolPageShell>
    );
}
