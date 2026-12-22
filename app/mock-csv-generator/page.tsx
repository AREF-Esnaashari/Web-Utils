import { MockCsvGeneratorPage } from "@/components/tools/mock-csv-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mock-csv-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MockCsvGeneratorPage />}>
            <ToolHelp path="/mock-csv-generator" />
        </ToolPageShell>
    );
}
