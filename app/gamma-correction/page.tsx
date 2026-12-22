import { GammaCorrectionPage } from "@/components/tools/gamma-correction";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gamma-correction");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GammaCorrectionPage />}>
            <ToolHelp path="/gamma-correction" />
        </ToolPageShell>
    );
}
