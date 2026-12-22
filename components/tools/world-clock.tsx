"use client";

import { LiveClockTool } from "@/components/tool-kit/live-clock-tool";

export function WorldClockPage() {
    return <LiveClockTool name="World Clock" description="Live clocks for cities around the world; add any time zone." compareZones={[{"zone":"America/Los_Angeles","label":"Los Angeles (Pacific)"},{"zone":"America/Chicago","label":"Chicago (Central)"},{"zone":"America/New_York","label":"New York (Eastern)"},{"zone":"UTC","label":"UTC"},{"zone":"Europe/London","label":"London"},{"zone":"Asia/Kolkata","label":"India"},{"zone":"Asia/Tokyo","label":"Tokyo"}]} editable />;
}
