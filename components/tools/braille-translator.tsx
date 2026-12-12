"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { brailleTranslator } from "@/lib/tools/text";

export function BrailleTranslatorPage() {
    return (
        <TextTool
            name="Braille Translator"
            description="Braille Translator transforms pasted text on this device."
            transform={(text, fields) => brailleTranslator(text, fields)}
        />
    );
}
