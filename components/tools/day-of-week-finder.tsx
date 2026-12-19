"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { dayOfWeekFinder } from "@/lib/tools/calc";

export function DayOfWeekFinderPage() {
    return (
        <FormTool
            name="Day Of Week Finder"
            description="Day Of Week Finder calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Date","type":"text","placeholder":"2000-01-01"}]}
            calculate={(fields) => dayOfWeekFinder(fields)}
        />
    );
}
