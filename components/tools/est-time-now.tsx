"use client";

import { LiveClockTool } from "@/components/tool-kit/live-clock-tool";

export function EstTimeNowPage() {
    return <LiveClockTool name="EST Time Now" description="See the current time in Eastern Time (EST/EDT), live." zone="America/New_York" zoneLabel="Eastern Time (New York)" compareZones={[{"zone":"America/Los_Angeles","label":"Los Angeles (Pacific)"},{"zone":"America/Chicago","label":"Chicago (Central)"},{"zone":"UTC","label":"UTC"},{"zone":"Europe/London","label":"London"},{"zone":"Asia/Kolkata","label":"India"},{"zone":"Asia/Tokyo","label":"Tokyo"}]} />;
}
