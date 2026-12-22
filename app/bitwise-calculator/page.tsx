import { BitwiseCalculatorPage } from "@/components/tools/bitwise-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bitwise-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BitwiseCalculatorPage />}>
            <ToolHelp path="/bitwise-calculator" />
        </ToolPageShell>
    );
}
