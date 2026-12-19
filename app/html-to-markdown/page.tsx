import { HtmlToMarkdownPage } from "@/components/tools/html-to-markdown";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("html-to-markdown");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HtmlToMarkdownPage />}>
            <ToolHelp path="/html-to-markdown" />
        </ToolPageShell>
    );
}
