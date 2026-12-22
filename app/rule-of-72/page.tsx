import { RuleOf72Page } from "@/components/tools/rule-of-72";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rule-of-72");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RuleOf72Page />}>
            <ToolHelp path="/rule-of-72" />
        </ToolPageShell>
    );
}
