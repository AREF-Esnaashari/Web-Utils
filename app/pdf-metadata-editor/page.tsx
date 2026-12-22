import { PdfMetadataEditorPage } from "@/components/tools/pdf-metadata-editor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-metadata-editor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfMetadataEditorPage />}>
            <ToolHelp path="/pdf-metadata-editor" />
        </ToolPageShell>
    );
}
