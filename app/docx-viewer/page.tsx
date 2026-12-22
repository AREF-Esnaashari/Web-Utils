import { DocxViewerPage } from "@/components/tools/docx-viewer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("docx-viewer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DocxViewerPage />}>
            <ToolHelp path="/docx-viewer" />
        </ToolPageShell>
    );
}
