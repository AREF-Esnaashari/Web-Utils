"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { shortVideoSafeZones } from "@/lib/tools/text";

export function ShortVideoSafeZonesPage() {
    return (
        <TextTool
            name="Short Video Safe Zones"
            description="Short Video Safe Zones builds social or marketing text on this device."
            transform={(text, fields) => shortVideoSafeZones(text, fields)}
        />
    );
}
