import { GanttChartMakerPage } from "@/components/tools/gantt-chart-maker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gantt-chart-maker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GanttChartMakerPage />}>
            <ToolHelp path="/gantt-chart-maker" />
        </ToolPageShell>
    );
}
