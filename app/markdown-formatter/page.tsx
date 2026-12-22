import { MarkdownFormatterPage } from "@/components/tools/markdown-formatter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markdown-formatter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MarkdownFormatterPage />}>
            <ToolHelp path="/markdown-formatter" />
        </ToolPageShell>
    );
}
