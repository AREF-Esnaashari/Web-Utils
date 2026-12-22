"use client";

import { TimerTool } from "@/components/tool-kit/timer-tool";

export function CountdownTimerPage() {
    return <TimerTool name="Countdown Timer" description="A simple countdown timer with pause, resume and an alarm beep." mode="countdown" />;
}
