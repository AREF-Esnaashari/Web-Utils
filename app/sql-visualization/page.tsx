import { SqlVisuPage } from "@/app/sql-visualization/_components/sql-visu-page";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return <ToolPageShell toolSlot={<SqlVisuPage />}>
            <ToolHelp path="/sql-visualization" />
        </ToolPageShell>;
}
