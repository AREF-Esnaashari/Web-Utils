import { CsvPivotTablePage } from "@/components/tools/csv-pivot-table";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-pivot-table");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvPivotTablePage />}>
            <ToolHelp path="/csv-pivot-table" />
        </ToolPageShell>
    );
}
