import { MarkdownToPdfPage } from "@/components/tools/markdown-to-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markdown-to-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MarkdownToPdfPage />}>
            <ToolHelp path="/markdown-to-pdf" />
        </ToolPageShell>
    );
}
