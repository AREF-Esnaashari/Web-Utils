"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { removeDiacritics } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: removeDiacritics(text) };
}

export function RemoveDiacriticsPage() {
    return (
        <LiveTextTool
            name="Remove Diacritics"
            description="Strip accents and diacritics from letters (é to e, ñ to n, ß to ss)."
            options={OPTIONS}
            compute={compute}
            filename="remove-diacritics.txt"
        />
    );
}
