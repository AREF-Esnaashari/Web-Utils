import { GanttChartMakerPage } from "@/components/tools/gantt-chart-maker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gantt-chart-maker");

export default function Page() {
    return <GanttChartMakerPage />;
}
