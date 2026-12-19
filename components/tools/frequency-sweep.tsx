"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { frequencySweep } from "@/lib/tools/audio";

export function FrequencySweepPage() {
    return (
        <FormTool
            name="Frequency Sweep"
            description="Frequency Sweep works with audio or video in this browser."
            fields={[{"id":"hz","label":"Frequency (Hz)","type":"number","placeholder":"440"},{"id":"seconds","label":"Seconds","type":"number","placeholder":"2"}]}
            calculate={(fields) => frequencySweep(fields)}
        />
    );
}
