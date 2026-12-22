import { CsvToPdfPage } from "@/components/tools/csv-to-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-to-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvToPdfPage />}>
            <ToolHelp path="/csv-to-pdf" />
        </ToolPageShell>
    );
}
