import { PdfStructureInspectorPage } from "@/components/tools/pdf-structure-inspector";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-structure-inspector");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfStructureInspectorPage />}>
            <ToolHelp path="/pdf-structure-inspector" />
        </ToolPageShell>
    );
}
