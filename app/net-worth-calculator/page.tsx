import { NetWorthCalculatorPage } from "@/components/tools/net-worth-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("net-worth-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<NetWorthCalculatorPage />}>
            <ToolHelp path="/net-worth-calculator" />
        </ToolPageShell>
    );
}
