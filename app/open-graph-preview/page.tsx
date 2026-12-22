import { OpenGraphPreviewPage } from "@/components/tools/open-graph-preview";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("open-graph-preview");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<OpenGraphPreviewPage />}>
            <ToolHelp path="/open-graph-preview" />
        </ToolPageShell>
    );
}
