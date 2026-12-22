"use client";

import { LiveClockTool } from "@/components/tool-kit/live-clock-tool";

export function CstTimeNowPage() {
    return <LiveClockTool name="CST Time Now" description="See the current time in Central Time (CST/CDT), live." zone="America/Chicago" zoneLabel="Central Time (Chicago)" compareZones={[{"zone":"America/Los_Angeles","label":"Los Angeles (Pacific)"},{"zone":"America/New_York","label":"New York (Eastern)"},{"zone":"UTC","label":"UTC"},{"zone":"Europe/London","label":"London"},{"zone":"Asia/Kolkata","label":"India"},{"zone":"Asia/Tokyo","label":"Tokyo"}]} />;
}
