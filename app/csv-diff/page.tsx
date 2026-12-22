import { CsvDiffPage } from "@/components/tools/csv-diff";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-diff");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvDiffPage />}>
            <ToolHelp path="/csv-diff" />
        </ToolPageShell>
    );
}
