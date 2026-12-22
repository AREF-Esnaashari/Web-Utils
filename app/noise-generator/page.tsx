import { NoiseGeneratorPage } from "@/components/tools/noise-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("noise-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<NoiseGeneratorPage />}>
            <ToolHelp path="/noise-generator" />
        </ToolPageShell>
    );
}
