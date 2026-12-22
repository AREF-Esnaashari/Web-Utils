import { UnitPriceComparisonPage } from "@/components/tools/unit-price-comparison";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("unit-price-comparison");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<UnitPriceComparisonPage />}>
            <ToolHelp path="/unit-price-comparison" />
        </ToolPageShell>
    );
}
