"use client";

import { TextTool } from "@/components/tools/_text-tool";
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
