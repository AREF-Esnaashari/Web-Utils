"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { emailListCleaner } from "@/lib/tools/text";

export function EmailListCleanerPage() {
    return (
        <TextTool
            name="Email List Cleaner"
            description="Email List Cleaner transforms pasted text on this device."
            transform={(text, fields) => emailListCleaner(text, fields)}
        />
    );
}
