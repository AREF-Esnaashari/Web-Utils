import { PdfToHtmlPage } from "@/components/tools/pdf-to-html";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-html");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfToHtmlPage />}>
            <ToolHelp path="/pdf-to-html" />
        </ToolPageShell>
    );
}
