import { PixelArtEffectPage } from "@/components/tools/pixel-art-effect";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pixel-art-effect");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PixelArtEffectPage />}>
            <ToolHelp path="/pixel-art-effect" />
        </ToolPageShell>
    );
}
