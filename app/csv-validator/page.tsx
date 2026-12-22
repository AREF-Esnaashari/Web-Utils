import { CsvValidatorPage } from "@/components/tools/csv-validator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-validator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvValidatorPage />}>
            <ToolHelp path="/csv-validator" />
        </ToolPageShell>
    );
}
