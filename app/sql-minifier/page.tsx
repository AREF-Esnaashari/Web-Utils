import { SqlMinifierPage } from "@/components/tools/sql-minifier";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sql-minifier");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SqlMinifierPage />}>
            <ToolHelp path="/sql-minifier" />
        </ToolPageShell>
    );
}
