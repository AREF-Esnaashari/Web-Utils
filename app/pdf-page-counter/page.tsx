import { PdfPageCounterPage } from "@/components/tools/pdf-page-counter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-page-counter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfPageCounterPage />}>
            <ToolHelp path="/pdf-page-counter" />
        </ToolPageShell>
    );
}
