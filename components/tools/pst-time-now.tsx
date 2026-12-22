"use client";

import { LiveClockTool } from "@/components/tool-kit/live-clock-tool";

export function PstTimeNowPage() {
    return <LiveClockTool name="PST Time Now" description="See the current time in Pacific Time (PST/PDT), live." zone="America/Los_Angeles" zoneLabel="Pacific Time (Los Angeles)" compareZones={[{"zone":"America/Chicago","label":"Chicago (Central)"},{"zone":"America/New_York","label":"New York (Eastern)"},{"zone":"UTC","label":"UTC"},{"zone":"Europe/London","label":"London"},{"zone":"Asia/Kolkata","label":"India"},{"zone":"Asia/Tokyo","label":"Tokyo"}]} />;
}
