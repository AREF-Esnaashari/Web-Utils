import { CsvMissingValuesPage } from "@/components/tools/csv-missing-values";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-missing-values");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvMissingValuesPage />}>
            <ToolHelp path="/csv-missing-values" />
        </ToolPageShell>
    );
}
