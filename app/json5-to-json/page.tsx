import { Json5ToJsonPage } from "@/components/tools/json5-to-json";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json5-to-json");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<Json5ToJsonPage />}>
            <ToolHelp path="/json5-to-json" />
        </ToolPageShell>
    );
}
