import { JsonSortKeysPage } from "@/components/tools/json-sort-keys";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-sort-keys");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JsonSortKeysPage />}>
            <ToolHelp path="/json-sort-keys" />
        </ToolPageShell>
    );
}
