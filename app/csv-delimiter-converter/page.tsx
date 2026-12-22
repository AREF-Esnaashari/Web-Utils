import { CsvDelimiterConverterPage } from "@/components/tools/csv-delimiter-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-delimiter-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvDelimiterConverterPage />}>
            <ToolHelp path="/csv-delimiter-converter" />
        </ToolPageShell>
    );
}
