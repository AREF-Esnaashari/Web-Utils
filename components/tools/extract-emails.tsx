"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { extractEmails } from "@/lib/tools/text";

export function ExtractEmailsPage() {
    return (
        <TextTool
            name="Extract Emails"
            description="Extract Emails transforms pasted text on this device."
            transform={(text, fields) => extractEmails(text, fields)}
        />
    );
}
