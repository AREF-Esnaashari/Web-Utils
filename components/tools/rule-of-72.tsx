"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { ruleOf72 } from "@/lib/tools/calc";

export function RuleOf72Page() {
    return (
        <FormTool
            name="Rule Of 72"
            description="Rule Of 72 handles the business calculation or document locally."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"10"}]}
            calculate={(fields) => ruleOf72(fields)}
        />
    );
}
