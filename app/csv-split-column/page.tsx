import { CsvSplitColumnPage } from "@/components/tools/csv-split-column";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-split-column");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvSplitColumnPage />}>
            <ToolHelp path="/csv-split-column" />
        </ToolPageShell>
    );
}
