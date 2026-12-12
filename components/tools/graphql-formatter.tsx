"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { graphqlFormatter } from "@/lib/tools/developer";

export function GraphqlFormatterPage() {
    return (
        <TextTool
            name="Graphql Formatter"
            description="Graphql Formatter runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => graphqlFormatter(text, fields)}
        />
    );
}
