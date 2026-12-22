import { PdfFontInspectorPage } from "@/components/tools/pdf-font-inspector";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-font-inspector");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfFontInspectorPage />}>
            <ToolHelp path="/pdf-font-inspector" />
        </ToolPageShell>
    );
}
