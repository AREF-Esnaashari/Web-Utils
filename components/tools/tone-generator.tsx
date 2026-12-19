"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { toneGenerator } from "@/lib/tools/audio";

export function ToneGeneratorPage() {
    return (
        <FormTool
            name="Tone Generator"
            description="Tone Generator works with audio or video in this browser."
            fields={[{"id":"hz","label":"Frequency (Hz)","type":"number","placeholder":"440"},{"id":"seconds","label":"Seconds","type":"number","placeholder":"2"}]}
            calculate={(fields) => toneGenerator(fields)}
        />
    );
}
