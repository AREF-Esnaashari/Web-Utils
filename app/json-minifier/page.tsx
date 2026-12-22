import { JsonMinifierPage } from "@/components/tools/json-minifier";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-minifier");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JsonMinifierPage />}>
            <ToolHelp path="/json-minifier" />
        </ToolPageShell>
    );
}
