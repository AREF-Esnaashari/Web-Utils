import { HalftoneEffectPage } from "@/components/tools/halftone-effect";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("halftone-effect");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HalftoneEffectPage />}>
            <ToolHelp path="/halftone-effect" />
        </ToolPageShell>
    );
}
