import { CsvAnalyzerPage } from "@/components/tools/csv-analyzer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-analyzer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvAnalyzerPage />}>
            <ToolHelp path="/csv-analyzer" />
        </ToolPageShell>
    );
}
