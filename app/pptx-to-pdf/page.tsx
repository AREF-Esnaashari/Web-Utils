import { PptxToPdfPage } from "@/components/tools/pptx-to-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pptx-to-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PptxToPdfPage />}>
            <ToolHelp path="/pptx-to-pdf" />
        </ToolPageShell>
    );
}
