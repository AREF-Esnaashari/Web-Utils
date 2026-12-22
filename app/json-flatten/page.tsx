import { JsonFlattenPage } from "@/components/tools/json-flatten";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-flatten");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JsonFlattenPage />}>
            <ToolHelp path="/json-flatten" />
        </ToolPageShell>
    );
}
