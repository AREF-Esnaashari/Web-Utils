import { SplitPdfByBookmarksPage } from "@/components/tools/split-pdf-by-bookmarks";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("split-pdf-by-bookmarks");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SplitPdfByBookmarksPage />}>
            <ToolHelp path="/split-pdf-by-bookmarks" />
        </ToolPageShell>
    );
}
