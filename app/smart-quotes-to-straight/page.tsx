import { SmartQuotesToStraightPage } from "@/components/tools/smart-quotes-to-straight";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("smart-quotes-to-straight");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SmartQuotesToStraightPage />}>
            <ToolHelp path="/smart-quotes-to-straight" />
        </ToolPageShell>
    );
}
