import { JsonStringUnescapePage } from "@/components/tools/json-string-unescape";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-string-unescape");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JsonStringUnescapePage />}>
            <ToolHelp path="/json-string-unescape" />
        </ToolPageShell>
    );
}
