import { PdfColorSpaceInspectorPage } from "@/components/tools/pdf-color-space-inspector";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-color-space-inspector");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfColorSpaceInspectorPage />}>
            <ToolHelp path="/pdf-color-space-inspector" />
        </ToolPageShell>
    );
}
