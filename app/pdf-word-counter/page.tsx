import { PdfWordCounterPage } from "@/components/tools/pdf-word-counter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-word-counter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfWordCounterPage />}>
            <ToolHelp path="/pdf-word-counter" />
        </ToolPageShell>
    );
}
