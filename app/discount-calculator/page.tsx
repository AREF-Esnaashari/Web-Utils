import { DiscountCalculatorPage } from "@/components/tools/discount-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("discount-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DiscountCalculatorPage />}>
            <ToolHelp path="/discount-calculator" />
        </ToolPageShell>
    );
}
