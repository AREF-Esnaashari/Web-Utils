import { EoqCalculatorPage } from "@/components/tools/eoq-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("eoq-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<EoqCalculatorPage />}>
            <ToolHelp path="/eoq-calculator" />
        </ToolPageShell>
    );
}
