import { FolderOverviewPage } from "@/components/tools/folder-overview";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("folder-overview");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FolderOverviewPage />}>
            <ToolHelp path="/folder-overview" />
        </ToolPageShell>
    );
}
