"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { wordWrap } from "@/lib/tools/text";

export function WordWrapPage() {
    return (
        <TextTool
            name="Word Wrap"
            description="Word Wrap transforms pasted text on this device."
            fields={[{"id":"a","label":"Width","type":"number","placeholder":"80"}]}
            transform={(text, fields) => wordWrap(text, fields)}
        />
    );
}
