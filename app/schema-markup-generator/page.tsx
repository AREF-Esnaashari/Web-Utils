import { SchemaMarkupGeneratorPage } from "@/components/tools/schema-markup-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("schema-markup-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SchemaMarkupGeneratorPage />}>
            <ToolHelp path="/schema-markup-generator" />
        </ToolPageShell>
    );
}
