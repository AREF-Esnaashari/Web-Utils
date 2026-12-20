import { TriangleCalculatorPage } from "@/components/tools/triangle-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("triangle-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TriangleCalculatorPage />}>
            <ToolHelp path="/triangle-calculator" />
        </ToolPageShell>
    );
}
