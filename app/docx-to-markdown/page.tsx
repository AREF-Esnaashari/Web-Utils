import { DocxToMarkdownPage } from "@/components/tools/docx-to-markdown";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("docx-to-markdown");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DocxToMarkdownPage />}>
            <ToolHelp path="/docx-to-markdown" />
        </ToolPageShell>
    );
}
