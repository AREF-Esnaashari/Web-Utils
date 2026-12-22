import { DocxToPdfPage } from "@/components/tools/docx-to-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("docx-to-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DocxToPdfPage />}>
            <ToolHelp path="/docx-to-pdf" />
        </ToolPageShell>
    );
}
