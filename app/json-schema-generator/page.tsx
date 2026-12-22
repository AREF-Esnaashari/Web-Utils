import { JsonSchemaGeneratorPage } from "@/components/tools/json-schema-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-schema-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JsonSchemaGeneratorPage />}>
            <ToolHelp path="/json-schema-generator" />
        </ToolPageShell>
    );
}
