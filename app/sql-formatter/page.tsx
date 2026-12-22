import { SqlFormatterPage } from "@/components/tools/sql-formatter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sql-formatter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SqlFormatterPage />}>
            <ToolHelp path="/sql-formatter" />
        </ToolPageShell>
    );
}
