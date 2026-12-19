"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { redirectRuleGenerator } from "@/lib/tools/developer";

export function RedirectRuleGeneratorPage() {
    return (
        <TextTool
            name="Redirect Rule Generator"
            description="Redirect Rule Generator runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => redirectRuleGenerator(text, fields)}
        />
    );
}
