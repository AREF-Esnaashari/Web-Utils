import { CsvFormatterPage } from "@/components/tools/csv-formatter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-formatter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvFormatterPage />}>
            <ToolHelp path="/csv-formatter" />
        </ToolPageShell>
    );
}
