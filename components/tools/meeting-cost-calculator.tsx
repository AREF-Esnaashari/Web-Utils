"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateMeetingCost } from "@/lib/finance-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "attendees",
        "label": "Attendees",
        "defaultValue": "6"
    },
    {
        "id": "hourly",
        "label": "Average hourly cost per person",
        "defaultValue": "50"
    },
    {
        "id": "minutes",
        "label": "Duration (minutes)",
        "defaultValue": "60"
    },
    {
        "id": "perWeek",
        "label": "Meetings per week — optional",
        "defaultValue": "0"
    }
];

export function MeetingCostCalculatorPage() {
    return <CalculatorTool name="Meeting Cost Calculator" description="Estimate what a meeting costs from attendees, hourly cost and duration." fields={FIELDS} compute={calculateMeetingCost} />;
}
