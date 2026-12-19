"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { sqlMinifier } from "@/lib/tools/developer";

export function SqlMinifierPage() {
    return (
        <TextTool
            name="SQL Minifier"
            description="SQL Minifier runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => sqlMinifier(text, fields)}
        />
    );
}
