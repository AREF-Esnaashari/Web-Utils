import { JsonValidatorPage } from "@/components/tools/json-validator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-validator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JsonValidatorPage />}>
            <ToolHelp path="/json-validator" />
        </ToolPageShell>
    );
}
