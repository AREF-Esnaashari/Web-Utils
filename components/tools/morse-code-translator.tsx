"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { morseCodeTranslator } from "@/lib/tools/text";

export function MorseCodeTranslatorPage() {
    return (
        <TextTool
            name="Morse Code Translator"
            description="Morse Code Translator transforms pasted text on this device."
            transform={(text, fields) => morseCodeTranslator(text, fields)}
        />
    );
}
