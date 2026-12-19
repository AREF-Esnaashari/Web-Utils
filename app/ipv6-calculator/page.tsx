import { Ipv6CalculatorPage } from "@/components/tools/ipv6-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<Ipv6CalculatorPage />}>
            <ToolHelp path="/ipv6-calculator" />
        </ToolPageShell>
    );
}
