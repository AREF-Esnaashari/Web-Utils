import { EmlViewerPage } from "@/components/tools/eml-viewer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("eml-viewer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<EmlViewerPage />}>
            <ToolHelp path="/eml-viewer" />
        </ToolPageShell>
    );
}
