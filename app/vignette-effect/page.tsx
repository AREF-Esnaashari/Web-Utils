import { VignetteEffectPage } from "@/components/tools/vignette-effect";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("vignette-effect");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VignetteEffectPage />}>
            <ToolHelp path="/vignette-effect" />
        </ToolPageShell>
    );
}
