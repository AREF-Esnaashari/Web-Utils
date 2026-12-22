import { DashedBorderGeneratorPage } from "@/components/tools/dashed-border-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dashed-border-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DashedBorderGeneratorPage />}>
            <ToolHelp path="/dashed-border-generator" />
        </ToolPageShell>
    );
}
