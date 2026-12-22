import { SqlInsertGeneratorPage } from "@/components/tools/sql-insert-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sql-insert-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SqlInsertGeneratorPage />}>
            <ToolHelp path="/sql-insert-generator" />
        </ToolPageShell>
    );
}
