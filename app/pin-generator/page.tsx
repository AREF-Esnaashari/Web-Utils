import { PinGeneratorPage } from "@/components/tools/pin-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pin-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PinGeneratorPage />}>
            <ToolHelp path="/pin-generator" />
        </ToolPageShell>
    );
}
