"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { spacingScaleGenerator } from "@/lib/tools/design";

export function SpacingScaleGeneratorPage() {
    return (
        <FormTool
            name="Spacing Scale Generator"
            description="Spacing Scale Generator generates CSS or design output in this browser."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => spacingScaleGenerator(fields)}
        />
    );
}
