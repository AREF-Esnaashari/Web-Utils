import { JsonToSqlPage } from "@/components/tools/json-to-sql";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-to-sql");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JsonToSqlPage />}>
            <ToolHelp path="/json-to-sql" />
        </ToolPageShell>
    );
}
