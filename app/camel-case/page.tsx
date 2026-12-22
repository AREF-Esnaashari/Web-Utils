import { CamelCasePage } from "@/components/tools/camel-case";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("camel-case");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CamelCasePage />}>
            <ToolHelp path="/camel-case" />
        </ToolPageShell>
    );
}
