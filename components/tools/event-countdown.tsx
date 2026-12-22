"use client";

import { TimerTool } from "@/components/tool-kit/timer-tool";

export function EventCountdownPage() {
    return <TimerTool name="Event Countdown" description="Count down the days, hours, minutes and seconds to any event." mode="event" />;
}
