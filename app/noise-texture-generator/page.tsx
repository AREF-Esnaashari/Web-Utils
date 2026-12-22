import { NoiseTextureGeneratorPage } from "@/components/tools/noise-texture-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("noise-texture-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<NoiseTextureGeneratorPage />}>
            <ToolHelp path="/noise-texture-generator" />
        </ToolPageShell>
    );
}
