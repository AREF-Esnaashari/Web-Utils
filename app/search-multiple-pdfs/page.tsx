import { SearchMultiplePdfsPage } from "@/components/tools/search-multiple-pdfs";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("search-multiple-pdfs");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SearchMultiplePdfsPage />}>
            <ToolHelp path="/search-multiple-pdfs" />
        </ToolPageShell>
    );
}
