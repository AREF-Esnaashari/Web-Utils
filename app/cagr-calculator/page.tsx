import { CagrCalculatorPage } from "@/components/tools/cagr-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cagr-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CagrCalculatorPage />}>
            <ToolHelp path="/cagr-calculator" />
        </ToolPageShell>
    );
}
