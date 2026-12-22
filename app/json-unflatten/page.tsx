import { JsonUnflattenPage } from "@/components/tools/json-unflatten";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-unflatten");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JsonUnflattenPage />}>
            <ToolHelp path="/json-unflatten" />
        </ToolPageShell>
    );
}
