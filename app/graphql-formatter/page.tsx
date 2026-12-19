import { GraphqlFormatterPage } from "@/components/tools/graphql-formatter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell
            toolSlot={
                <>
                    <h1 className="sr-only">Graphql Formatter</h1>
                    <GraphqlFormatterPage />
                </>
            }
        >
            <ToolHelp path="/graphql-formatter" />
        </ToolPageShell>
    );
}
