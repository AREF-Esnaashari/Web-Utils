import { ExponentRootCalculatorPage } from "@/components/tools/exponent-root-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("exponent-root-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ExponentRootCalculatorPage />}>
            <ToolHelp path="/exponent-root-calculator" />
        </ToolPageShell>
    );
}
