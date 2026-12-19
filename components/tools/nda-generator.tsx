"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { ndaGenerator } from "@/lib/tools/business";

export function NdaGeneratorPage() {
    return (
        <FormTool
            name="Nda Generator"
            description="Nda Generator handles the business calculation or document locally."
            fields={[{"id":"a","label":"Name / title","type":"text","placeholder":"Acme"},{"id":"b","label":"Amount or details","type":"text","placeholder":"100"},{"id":"c","label":"Notes","type":"text"}]}
            calculate={(fields) => ndaGenerator(fields)}
        />
    );
}
