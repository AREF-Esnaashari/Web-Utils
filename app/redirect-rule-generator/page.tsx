import { RedirectRuleGeneratorPage } from "@/components/tools/redirect-rule-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("redirect-rule-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RedirectRuleGeneratorPage />}>
            <ToolHelp path="/redirect-rule-generator" />
        </ToolPageShell>
    );
}
