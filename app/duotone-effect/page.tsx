import { DuotoneEffectPage } from "@/components/tools/duotone-effect";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("duotone-effect");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DuotoneEffectPage />}>
            <ToolHelp path="/duotone-effect" />
        </ToolPageShell>
    );
}
