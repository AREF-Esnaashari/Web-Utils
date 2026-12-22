import { CircleCalculatorPage } from "@/components/tools/circle-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("circle-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CircleCalculatorPage />}>
            <ToolHelp path="/circle-calculator" />
        </ToolPageShell>
    );
}
