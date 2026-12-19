"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { ganttChartMaker } from "@/lib/tools/business";

export function GanttChartMakerPage() {
    return (
        <FormTool
            name="Gantt Chart Maker"
            description="Gantt Chart Maker handles the business calculation or document locally."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => ganttChartMaker(fields)}
        />
    );
}
