"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { toNato } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: toNato(text) };
}

export function NatoPhoneticAlphabetPage() {
    return (
        <LiveTextTool
            name="NATO Phonetic Alphabet"
            description="Spell text with the NATO phonetic alphabet (Alfa, Bravo, Charlie)."
            options={OPTIONS}
            compute={compute}
            filename="nato-phonetic-alphabet.txt"
        />
    );
}
