import { PdfBookmarksEditorPage } from "@/components/tools/pdf-bookmarks-editor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-bookmarks-editor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfBookmarksEditorPage />}>
            <ToolHelp path="/pdf-bookmarks-editor" />
        </ToolPageShell>
    );
}
