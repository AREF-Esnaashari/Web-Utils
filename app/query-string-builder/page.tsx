import { QueryStringBuilderPage } from "@/components/tools/query-string-builder";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("query-string-builder");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<QueryStringBuilderPage />}>
            <ToolHelp path="/query-string-builder" />
        </ToolPageShell>
    );
}
