import { CssGradientGeneratorPage } from "@/components/tools/css-gradient-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-gradient-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CssGradientGeneratorPage />}>
            <ToolHelp path="/css-gradient-generator" />
        </ToolPageShell>
    );
}
