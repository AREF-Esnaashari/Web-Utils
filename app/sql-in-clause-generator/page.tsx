import { SqlInClauseGeneratorPage } from "@/components/tools/sql-in-clause-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sql-in-clause-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SqlInClauseGeneratorPage />}>
            <ToolHelp path="/sql-in-clause-generator" />
        </ToolPageShell>
    );
}
