import { PdfToMarkdownPage } from "@/components/tools/pdf-to-markdown";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-markdown");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfToMarkdownPage />}>
            <ToolHelp path="/pdf-to-markdown" />
        </ToolPageShell>
    );
}
