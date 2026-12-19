"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { pomodoroTimer } from "@/lib/tools/calc";

export function PomodoroTimerPage() {
    return (
        <FormTool
            name="Pomodoro Timer"
            description="Pomodoro Timer calculates the result in this browser. Nothing is uploaded."
            fields={[]}
            calculate={(fields) => pomodoroTimer(fields)}
        />
    );
}
