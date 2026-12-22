import { PatternGeneratorPage } from "@/components/tools/pattern-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pattern-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PatternGeneratorPage />}>
            <ToolHelp path="/pattern-generator" />
        </ToolPageShell>
    );
}
