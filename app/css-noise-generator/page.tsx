import { CssNoiseGeneratorPage } from "@/components/tools/css-noise-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-noise-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CssNoiseGeneratorPage />}>
            <ToolHelp path="/css-noise-generator" />
        </ToolPageShell>
    );
}
