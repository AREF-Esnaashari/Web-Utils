import { VirtualPianoPage } from "@/components/tools/virtual-piano";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("virtual-piano");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VirtualPianoPage />}>
            <ToolHelp path="/virtual-piano" />
        </ToolPageShell>
    );
}
