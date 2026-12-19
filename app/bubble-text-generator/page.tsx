import { BubbleTextGeneratorPage } from "@/components/tools/bubble-text-generator";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("bubble-text-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BubbleTextGeneratorPage />}>
            <ToolHelp path="/bubble-text-generator" />
        </ToolPageShell>
    );
}
