"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { cssNoiseGenerator } from "@/lib/tools/design";

export function CssNoiseGeneratorPage() {
    return (
        <FormTool
            name="CSS Noise Generator"
            description="CSS Noise Generator generates CSS or design output in this browser."
            fields={[{"id":"hz","label":"Frequency (Hz)","type":"number","placeholder":"440"},{"id":"seconds","label":"Seconds","type":"number","placeholder":"2"}]}
            calculate={(fields) => cssNoiseGenerator(fields)}
        />
    );
}
