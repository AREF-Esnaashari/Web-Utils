"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { emailSignatureGenerator } from "@/lib/tools/business";

export function EmailSignatureGeneratorPage() {
    return (
        <FormTool
            name="Email Signature Generator"
            description="Email Signature Generator handles the business calculation or document locally."
            fields={[{"id":"a","label":"Name / title","type":"text","placeholder":"Acme"},{"id":"b","label":"Amount or details","type":"text","placeholder":"100"},{"id":"c","label":"Notes","type":"text"}]}
            calculate={(fields) => emailSignatureGenerator(fields)}
        />
    );
}
