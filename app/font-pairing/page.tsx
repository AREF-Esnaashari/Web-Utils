import { FontPairingPage } from "@/components/tools/font-pairing";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("font-pairing");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FontPairingPage />}>
            <ToolHelp path="/font-pairing" />
        </ToolPageShell>
    );
}
