import { DpiPrintSizeCalculatorPage } from "@/components/tools/dpi-print-size-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dpi-print-size-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DpiPrintSizeCalculatorPage />}>
            <ToolHelp path="/dpi-print-size-calculator" />
        </ToolPageShell>
    );
}
