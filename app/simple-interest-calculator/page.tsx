import { SimpleInterestCalculatorPage } from "@/components/tools/simple-interest-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("simple-interest-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SimpleInterestCalculatorPage />}>
            <ToolHelp path="/simple-interest-calculator" />
        </ToolPageShell>
    );
}
