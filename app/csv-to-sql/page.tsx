import { CsvToSqlPage } from "@/components/tools/csv-to-sql";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-to-sql");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvToSqlPage />}>
            <ToolHelp path="/csv-to-sql" />
        </ToolPageShell>
    );
}
