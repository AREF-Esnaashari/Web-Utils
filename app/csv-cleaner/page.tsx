import { CsvCleanerPage } from "@/components/tools/csv-cleaner";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-cleaner");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvCleanerPage />}>
            <ToolHelp path="/csv-cleaner" />
        </ToolPageShell>
    );
}
