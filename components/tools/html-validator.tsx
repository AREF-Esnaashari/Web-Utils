"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { htmlValidator } from "@/lib/tools/developer";

export function HtmlValidatorPage() {
    return (
        <TextTool
            name="HTML Validator"
            description="HTML Validator runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => htmlValidator(text, fields)}
        />
    );
}
