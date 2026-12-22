import { TsvToCsvPage } from "@/components/tools/tsv-to-csv";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("tsv-to-csv");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TsvToCsvPage />}>
            <ToolHelp path="/tsv-to-csv" />
        </ToolPageShell>
    );
}
