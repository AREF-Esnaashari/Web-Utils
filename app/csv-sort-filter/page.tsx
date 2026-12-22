import { CsvSortFilterPage } from "@/components/tools/csv-sort-filter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-sort-filter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvSortFilterPage />}>
            <ToolHelp path="/csv-sort-filter" />
        </ToolPageShell>
    );
}
