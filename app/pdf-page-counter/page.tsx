import { PdfPageCounterPage } from "@/components/tools/pdf-page-counter";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-page-counter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfPageCounterPage />}>
            <ToolHelp path="/pdf-page-counter" />
        </ToolPageShell>
    );
}
