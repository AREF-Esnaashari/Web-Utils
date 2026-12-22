import { BasicCalculatorPage } from "@/components/tools/basic-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("basic-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BasicCalculatorPage />}>
            <ToolHelp path="/basic-calculator" />
        </ToolPageShell>
    );
}
