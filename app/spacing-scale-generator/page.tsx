import { SpacingScaleGeneratorPage } from "@/components/tools/spacing-scale-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("spacing-scale-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SpacingScaleGeneratorPage />}>
            <ToolHelp path="/spacing-scale-generator" />
        </ToolPageShell>
    );
}
