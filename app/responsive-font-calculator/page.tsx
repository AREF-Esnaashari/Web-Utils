import { ResponsiveFontCalculatorPage } from "@/components/tools/responsive-font-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("responsive-font-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ResponsiveFontCalculatorPage />}>
            <ToolHelp path="/responsive-font-calculator" />
        </ToolPageShell>
    );
}
