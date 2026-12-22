import { CssSpecificityCalculatorPage } from "@/components/tools/css-specificity-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-specificity-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CssSpecificityCalculatorPage />}>
            <ToolHelp path="/css-specificity-calculator" />
        </ToolPageShell>
    );
}
