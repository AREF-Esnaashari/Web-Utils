import { PdfEditorPage } from "@/components/tools/pdf-editor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-editor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfEditorPage />}>
            <ToolHelp path="/pdf-editor" />
        </ToolPageShell>
    );
}
