import { MarkdownDiffPage } from "@/components/tools/markdown-diff";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markdown-diff");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MarkdownDiffPage />}>
            <ToolHelp path="/markdown-diff" />
        </ToolPageShell>
    );
}
