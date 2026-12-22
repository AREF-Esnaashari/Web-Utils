import { PdfToEpubPage } from "@/components/tools/pdf-to-epub";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-epub");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfToEpubPage />}>
            <ToolHelp path="/pdf-to-epub" />
        </ToolPageShell>
    );
}
