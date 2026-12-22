import { GradientTextGeneratorPage } from "@/components/tools/gradient-text-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gradient-text-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GradientTextGeneratorPage />}>
            <ToolHelp path="/gradient-text-generator" />
        </ToolPageShell>
    );
}
