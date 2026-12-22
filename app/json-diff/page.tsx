import { JsonDiffPage } from "@/components/tools/json-diff";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-diff");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JsonDiffPage />}>
            <ToolHelp path="/json-diff" />
        </ToolPageShell>
    );
}
