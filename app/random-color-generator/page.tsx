import { RandomColorGeneratorPage } from "@/components/tools/random-color-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-color-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RandomColorGeneratorPage />}>
            <ToolHelp path="/random-color-generator" />
        </ToolPageShell>
    );
}
