"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { regexExplainer } from "@/lib/tools/developer";

export function RegexExplainerPage() {
    return (
        <TextTool
            name="REGEX Explainer"
            description="REGEX Explainer runs on code and developer data in this tab."
            fields={[{"id":"a","label":"Pattern","type":"text","placeholder":"\\w+"}]}
            transform={(text, fields) => regexExplainer(text, fields)}
        />
    );
}
