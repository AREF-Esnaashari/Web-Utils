import { CsvJoinPage } from "@/components/tools/csv-join";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-join");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CsvJoinPage />}>
            <ToolHelp path="/csv-join" />
        </ToolPageShell>
    );
}
