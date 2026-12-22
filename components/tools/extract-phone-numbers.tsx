"use client";

import { TextExtractorTool, type ExtractorToggle } from "@/components/tool-kit/text-extractor-tool";
import { extractPhoneNumbersFromText } from "@/lib/extract-phone-numbers";

const TOGGLES: ExtractorToggle[] = [
    { id: "normalize", label: "Normalize to digits (+15551234567)", defaultValue: false },
    { id: "internationalOnly", label: "Only numbers with a country code", defaultValue: false },
];

export function ExtractPhoneNumbersPage() {
    return (
        <TextExtractorTool
            name="Extract Phone Numbers"
            description="Find phone numbers in pasted text in international and national formats, normalize them and copy or download the list. Nothing leaves this tab."
            noun={["phone number", "phone numbers"]}
            placeholder={"Paste text containing phone numbers, for example:\nCall +1 (555) 123-4567 or +44 20 7946 0958."}
            filename="extract-phone-numbers.txt"
            toggles={TOGGLES}
            sortLabels={{ asc: "0 to 9", desc: "9 to 0" }}
            extract={extractPhoneNumbersFromText}
        />
    );
}
