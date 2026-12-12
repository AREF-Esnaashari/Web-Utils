"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { markdownEditor } from "@/lib/tools/text";

export function MarkdownEditorPage() {
    return (
        <TextTool
            name="Markdown Editor"
            description="Markdown Editor transforms pasted text on this device."
            transform={(text, fields) => markdownEditor(text, fields)}
        />
    );
}
