"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { findAndReplace } from "@/lib/tools/text";

export function FindAndReplacePage() {
    return (
        <TextTool
            name="Find And Replace"
            description="Find And Replace transforms pasted text on this device."
            fields={[{"id":"a","label":"Find","type":"text","placeholder":"old"},{"id":"b","label":"Replace with","type":"text","placeholder":"new"}]}
            transform={(text, fields) => findAndReplace(text, fields)}
        />
    );
}
