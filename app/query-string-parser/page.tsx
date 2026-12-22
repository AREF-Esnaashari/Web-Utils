import { QueryStringParserPage } from "@/components/tools/query-string-parser";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("query-string-parser");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<QueryStringParserPage />}>
            <ToolHelp path="/query-string-parser" />
        </ToolPageShell>
    );
}
