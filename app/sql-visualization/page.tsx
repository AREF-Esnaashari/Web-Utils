import { SqlVisuPage } from "@/app/sql-visualization/_components/sql-visu-page";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return <ToolPageShell toolSlot={<SqlVisuPage />}>
            <ToolHelp path="/sql-visualization" />
        </ToolPageShell>;
}
