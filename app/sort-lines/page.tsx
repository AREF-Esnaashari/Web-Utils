import { SortLinesPage } from "@/components/tools/sort-lines";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sort-lines");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SortLinesPage />}>
            <ToolHelp path="/sort-lines" />
        </ToolPageShell>
    );
}
