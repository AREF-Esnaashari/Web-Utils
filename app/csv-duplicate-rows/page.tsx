import { CsvDuplicateRowsPage } from "@/components/tools/csv-duplicate-rows";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-duplicate-rows");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvDuplicateRowsPage />}>
            <ToolHelp path="/csv-duplicate-rows" />
        </ToolPageShell>
    );
}
