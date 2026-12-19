import { GraphqlFormatterPage } from "@/components/tools/graphql-formatter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";

export default function Page() {
    return (
        <ToolPageShell
            toolSlot={
                <>
                    <h1 className="sr-only">Graphql Formatter</h1>
                    <GraphqlFormatterPage />
                </>
            }
        />
    );
}
