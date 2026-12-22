import { SvgWaveGeneratorPage } from "@/components/tools/svg-wave-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-wave-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SvgWaveGeneratorPage />}>
            <ToolHelp path="/svg-wave-generator" />
        </ToolPageShell>
    );
}
