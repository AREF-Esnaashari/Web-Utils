import { BodyFatCalculatorPage } from "@/components/tools/body-fat-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("body-fat-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BodyFatCalculatorPage />}>
            <ToolHelp path="/body-fat-calculator" />
        </ToolPageShell>
    );
}
