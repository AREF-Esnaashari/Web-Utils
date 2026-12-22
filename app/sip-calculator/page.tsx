import { SipCalculatorPage } from "@/components/tools/sip-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sip-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SipCalculatorPage />}>
            <ToolHelp path="/sip-calculator" />
        </ToolPageShell>
    );
}
