import { RegexExplainerPage } from "@/components/tools/regex-explainer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("regex-explainer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RegexExplainerPage />}>
            <ToolHelp path="/regex-explainer" />
        </ToolPageShell>
    );
}
