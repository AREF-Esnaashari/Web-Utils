import { CsvMergeColumnsPage } from "@/components/tools/csv-merge-columns";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-merge-columns");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvMergeColumnsPage />}>
            <ToolHelp path="/csv-merge-columns" />
        </ToolPageShell>
    );
}
