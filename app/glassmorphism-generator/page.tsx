import { GlassmorphismGeneratorPage } from "@/components/tools/glassmorphism-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("glassmorphism-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GlassmorphismGeneratorPage />}>
            <ToolHelp path="/glassmorphism-generator" />
        </ToolPageShell>
    );
}
