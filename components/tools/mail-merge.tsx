"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { mailMerge } from "@/lib/tools/text";

export function MailMergePage() {
    return (
        <TextTool
            name="Mail Merge"
            description="Mail Merge transforms pasted text on this device."
            fields={[{"id":"a","label":"Name","type":"text","placeholder":"friend"}]}
            transform={(text, fields) => mailMerge(text, fields)}
        />
    );
}
