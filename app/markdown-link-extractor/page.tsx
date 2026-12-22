import { MarkdownLinkExtractorPage } from "@/components/tools/markdown-link-extractor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markdown-link-extractor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MarkdownLinkExtractorPage />}>
            <ToolHelp path="/markdown-link-extractor" />
        </ToolPageShell>
    );
}
