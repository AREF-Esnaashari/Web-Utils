import { CsvToTsvPage } from "@/components/tools/csv-to-tsv";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-to-tsv");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvToTsvPage />}>
            <ToolHelp path="/csv-to-tsv" />
        </ToolPageShell>
    );
}
