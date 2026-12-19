import { PdfToTextPage } from "@/components/tools/pdf-to-text";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-text");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfToTextPage />}>
            <ToolHelp path="/pdf-to-text" />
        </ToolPageShell>
    );
}
