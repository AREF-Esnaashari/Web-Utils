import { JsonToCsvPage } from "@/components/tools/json-to-csv";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-to-csv");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JsonToCsvPage />}>
            <ToolHelp path="/json-to-csv" />
        </ToolPageShell>
    );
}
