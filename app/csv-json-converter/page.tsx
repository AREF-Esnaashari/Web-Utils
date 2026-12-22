import { CsvJsonConverterPage } from "@/components/tools/csv-json-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-json-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvJsonConverterPage />}>
            <ToolHelp path="/csv-json-converter" />
        </ToolPageShell>
    );
}
