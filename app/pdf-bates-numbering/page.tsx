import { PdfBatesNumberingPage } from "@/components/tools/pdf-bates-numbering";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-bates-numbering");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfBatesNumberingPage />}>
            <ToolHelp path="/pdf-bates-numbering" />
        </ToolPageShell>
    );
}
