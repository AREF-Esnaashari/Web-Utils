import { RandomNameGeneratorPage } from "@/components/tools/random-name-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-name-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RandomNameGeneratorPage />}>
            <ToolHelp path="/random-name-generator" />
        </ToolPageShell>
    );
}
