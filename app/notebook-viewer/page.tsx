import { NotebookViewerPage } from "@/components/tools/notebook-viewer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("notebook-viewer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<NotebookViewerPage />}>
            <ToolHelp path="/notebook-viewer" />
        </ToolPageShell>
    );
}
