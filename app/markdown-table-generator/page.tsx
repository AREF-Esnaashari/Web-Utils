import { MarkdownTableGeneratorPage } from "@/components/tools/markdown-table-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markdown-table-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MarkdownTableGeneratorPage />}>
            <ToolHelp path="/markdown-table-generator" />
        </ToolPageShell>
    );
}
