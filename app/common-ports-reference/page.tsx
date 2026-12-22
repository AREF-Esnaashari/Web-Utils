import { CommonPortsReferencePage } from "@/components/tools/common-ports-reference";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("common-ports-reference");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CommonPortsReferencePage />}>
            <ToolHelp path="/common-ports-reference" />
        </ToolPageShell>
    );
}
