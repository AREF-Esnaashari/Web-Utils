"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { randomPicker } from "@/lib/tools/calc";

export function RandomPickerPage() {
    return (
        <FormTool
            name="Random Picker"
            description="Random Picker calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Minimum","type":"number","placeholder":"1"},{"id":"b","label":"Maximum","type":"number","placeholder":"100"}]}
            calculate={(fields) => randomPicker(fields)}
        />
    );
}
