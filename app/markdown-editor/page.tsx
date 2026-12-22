import { MarkdownEditorPage } from "@/components/tools/markdown-editor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markdown-editor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MarkdownEditorPage />}>
            <ToolHelp path="/markdown-editor" />
        </ToolPageShell>
    );
}
