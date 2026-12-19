"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { dtmfToneGenerator } from "@/lib/tools/audio";

export function DtmfToneGeneratorPage() {
    return (
        <FormTool
            name="Dtmf Tone Generator"
            description="Dtmf Tone Generator works with audio or video in this browser."
            fields={[{"id":"hz","label":"Frequency (Hz)","type":"number","placeholder":"440"},{"id":"seconds","label":"Seconds","type":"number","placeholder":"2"}]}
            calculate={(fields) => dtmfToneGenerator(fields)}
        />
    );
}
