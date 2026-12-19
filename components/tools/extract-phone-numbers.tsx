"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { extractPhoneNumbers } from "@/lib/tools/text";

export function ExtractPhoneNumbersPage() {
    return (
        <TextTool
            name="Extract Phone Numbers"
            description="Extract Phone Numbers transforms pasted text on this device."
            transform={(text, fields) => extractPhoneNumbers(text, fields)}
        />
    );
}
