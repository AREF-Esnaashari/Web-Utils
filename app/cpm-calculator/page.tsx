import { CpmCalculatorPage } from "@/components/tools/cpm-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cpm-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CpmCalculatorPage />}>
            <ToolHelp path="/cpm-calculator" />
        </ToolPageShell>
    );
}
