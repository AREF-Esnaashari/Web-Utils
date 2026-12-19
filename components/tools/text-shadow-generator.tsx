"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { textShadowGenerator } from "@/lib/tools/design";

export function TextShadowGeneratorPage() {
    return (
        <FormTool
            name="Text Shadow Generator"
            description="Text Shadow Generator generates CSS or design output in this browser."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => textShadowGenerator(fields)}
        />
    );
}
