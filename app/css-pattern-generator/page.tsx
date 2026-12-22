import { CssPatternGeneratorPage } from "@/components/tools/css-pattern-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-pattern-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CssPatternGeneratorPage />}>
            <ToolHelp path="/css-pattern-generator" />
        </ToolPageShell>
    );
}
