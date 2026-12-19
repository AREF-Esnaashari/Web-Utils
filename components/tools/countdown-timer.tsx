"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { countdownTimer } from "@/lib/tools/calc";

export function CountdownTimerPage() {
    return (
        <FormTool
            name="Countdown Timer"
            description="Countdown Timer calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Start date","type":"text","placeholder":"2000-01-01"},{"id":"b","label":"End date or days","type":"text","placeholder":"2026-12-12"}]}
            calculate={(fields) => countdownTimer(fields)}
        />
    );
}
