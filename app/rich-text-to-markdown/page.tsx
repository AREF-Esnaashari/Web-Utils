import { RichTextToMarkdownPage } from "@/components/tools/rich-text-to-markdown";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rich-text-to-markdown");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RichTextToMarkdownPage />}>
            <ToolHelp path="/rich-text-to-markdown" />
        </ToolPageShell>
    );
}
