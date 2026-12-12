"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { icsCalendarTool } from "@/lib/tools/files";

export function IcsCalendarToolPage() {
    return (
        <FileTool
            name="ICS Calendar Tool"
            description="ICS Calendar Tool inspects or converts files in this browser."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => icsCalendarTool(files, fields, text)}
        />
    );
}
