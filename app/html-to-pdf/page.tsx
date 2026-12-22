import { HtmlToPdfPage } from "@/components/tools/html-to-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("html-to-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HtmlToPdfPage />}>
            <ToolHelp path="/html-to-pdf" />
        </ToolPageShell>
    );
}
