"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { asciiTable } from "@/lib/tools/developer";

export function AsciiTablePage() {
    return (
        <TextTool
            name="ASCII Table"
            description="ASCII Table runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => asciiTable(text, fields)}
        />
    );
}
