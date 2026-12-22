import { CsvRandomSamplePage } from "@/components/tools/csv-random-sample";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-random-sample");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvRandomSamplePage />}>
            <ToolHelp path="/csv-random-sample" />
        </ToolPageShell>
    );
}
