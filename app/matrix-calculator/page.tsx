import { MatrixCalculatorPage } from "@/components/tools/matrix-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("matrix-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MatrixCalculatorPage />}>
            <ToolHelp path="/matrix-calculator" />
        </ToolPageShell>
    );
}
