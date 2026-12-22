import { MarkdownToHtmlPage } from "@/components/tools/markdown-to-html";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markdown-to-html");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MarkdownToHtmlPage />}>
            <ToolHelp path="/markdown-to-html" />
        </ToolPageShell>
    );
}
