import { SubnetCalculatorPage } from "@/components/tools/subnet-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("subnet-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SubnetCalculatorPage />}>
            <ToolHelp path="/subnet-calculator" />
        </ToolPageShell>
    );
}
