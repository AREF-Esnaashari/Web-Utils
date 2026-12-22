import { PdfToDocxPage } from "@/components/tools/pdf-to-docx";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-docx");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfToDocxPage />}>
            <ToolHelp path="/pdf-to-docx" />
        </ToolPageShell>
    );
}
