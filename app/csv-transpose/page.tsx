import { CsvTransposePage } from "@/components/tools/csv-transpose";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-transpose");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvTransposePage />}>
            <ToolHelp path="/csv-transpose" />
        </ToolPageShell>
    );
}
