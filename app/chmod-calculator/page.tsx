import { ChmodCalculatorPage } from "@/components/tools/chmod-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("chmod-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ChmodCalculatorPage />}>
            <ToolHelp path="/chmod-calculator" />
        </ToolPageShell>
    );
}
