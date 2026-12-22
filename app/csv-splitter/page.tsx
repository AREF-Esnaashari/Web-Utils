import { CsvSplitterPage } from "@/components/tools/csv-splitter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-splitter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvSplitterPage />}>
            <ToolHelp path="/csv-splitter" />
        </ToolPageShell>
    );
}
