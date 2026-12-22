import { DotCasePage } from "@/components/tools/dot-case";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dot-case");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DotCasePage />}>
            <ToolHelp path="/dot-case" />
        </ToolPageShell>
    );
}
