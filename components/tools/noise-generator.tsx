"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { noiseGenerator } from "@/lib/tools/audio";

export function NoiseGeneratorPage() {
    return (
        <FormTool
            name="Noise Generator"
            description="Noise Generator works with audio or video in this browser."
            fields={[{"id":"hz","label":"Frequency (Hz)","type":"number","placeholder":"440"},{"id":"seconds","label":"Seconds","type":"number","placeholder":"2"}]}
            calculate={(fields) => noiseGenerator(fields)}
        />
    );
}
