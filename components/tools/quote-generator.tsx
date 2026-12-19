"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { quoteGenerator } from "@/lib/tools/business";

export function QuoteGeneratorPage() {
    return (
        <FormTool
            name="Quote Generator"
            description="Quote Generator handles the business calculation or document locally."
            fields={[{"id":"a","label":"Name / title","type":"text","placeholder":"Acme"},{"id":"b","label":"Amount or details","type":"text","placeholder":"100"},{"id":"c","label":"Notes","type":"text"}]}
            calculate={(fields) => quoteGenerator(fields)}
        />
    );
}
