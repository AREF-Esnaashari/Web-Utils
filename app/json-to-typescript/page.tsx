import { JsonToTypescriptPage } from "@/components/tools/json-to-typescript";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-to-typescript");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JsonToTypescriptPage />}>
            <ToolHelp path="/json-to-typescript" />
        </ToolPageShell>
    );
}
