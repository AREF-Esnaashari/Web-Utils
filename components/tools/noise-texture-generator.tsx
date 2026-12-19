"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { noiseTextureGenerator } from "@/lib/tools/design";

export function NoiseTextureGeneratorPage() {
    return (
        <FormTool
            name="Noise Texture Generator"
            description="Noise Texture Generator generates CSS or design output in this browser."
            fields={[{"id":"hz","label":"Frequency (Hz)","type":"number","placeholder":"440"},{"id":"seconds","label":"Seconds","type":"number","placeholder":"2"}]}
            calculate={(fields) => noiseTextureGenerator(fields)}
        />
    );
}
