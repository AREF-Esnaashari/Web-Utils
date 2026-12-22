import { MarkdownTocGeneratorPage } from "@/components/tools/markdown-toc-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markdown-toc-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MarkdownTocGeneratorPage />}>
            <ToolHelp path="/markdown-toc-generator" />
        </ToolPageShell>
    );
}
