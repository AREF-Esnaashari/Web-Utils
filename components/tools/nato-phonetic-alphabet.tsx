"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { natoPhoneticAlphabet } from "@/lib/tools/text";

export function NatoPhoneticAlphabetPage() {
    return (
        <TextTool
            name="Nato Phonetic Alphabet"
            description="Nato Phonetic Alphabet transforms pasted text on this device."
            transform={(text, fields) => natoPhoneticAlphabet(text, fields)}
        />
    );
}
