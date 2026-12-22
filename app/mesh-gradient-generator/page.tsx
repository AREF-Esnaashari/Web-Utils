import { MeshGradientGeneratorPage } from "@/components/tools/mesh-gradient-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mesh-gradient-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MeshGradientGeneratorPage />}>
            <ToolHelp path="/mesh-gradient-generator" />
        </ToolPageShell>
    );
}
