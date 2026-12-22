import { PdfToPptxPage } from "@/components/tools/pdf-to-pptx";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-pptx");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfToPptxPage />}>
            <ToolHelp path="/pdf-to-pptx" />
        </ToolPageShell>
    );
}
