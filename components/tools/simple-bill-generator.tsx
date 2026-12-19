"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { simpleBillGenerator } from "@/lib/tools/business";

export function SimpleBillGeneratorPage() {
    return (
        <FormTool
            name="Simple Bill Generator"
            description="Simple Bill Generator handles the business calculation or document locally."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => simpleBillGenerator(fields)}
        />
    );
}
