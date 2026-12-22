import { ModuloCalculatorPage } from "@/components/tools/modulo-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("modulo-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ModuloCalculatorPage />}>
            <ToolHelp path="/modulo-calculator" />
        </ToolPageShell>
    );
}
