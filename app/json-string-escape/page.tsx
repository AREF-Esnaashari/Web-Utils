import { JsonStringEscapePage } from "@/components/tools/json-string-escape";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-string-escape");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JsonStringEscapePage />}>
            <ToolHelp path="/json-string-escape" />
        </ToolPageShell>
    );
}
